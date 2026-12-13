/**
 * Portfolio project sync.
 *
 * Reads `content/projects/*.json`, pulls repository metadata (local git and/or
 * GitHub API), parses roadmap / kanban documentation, renders Markdown docs to
 * HTML, and writes `src/generated/projects/<id>/`.
 *
 * Usage:
 *   npm run sync:projects
 *   npm run sync:projects -- --project=lamplighter
 *   npm run sync:projects -- --remote          # ignore localPath (CI mode)
 *   npm run sync:projects -- --offline         # no GitHub calls
 *
 * Env:
 *   GITHUB_TOKEN  optional; required for private repositories and recommended
 *                 in CI to avoid the anonymous API rate limit.
 */

import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { basename, dirname, extname, join, normalize, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { marked, Renderer } from "marked";
import type {
  Project,
  ProjectActivity,
  ProjectDocMeta,
  ProjectMetric,
  ProjectMilestone,
  ProjectProgress,
  ProjectRelease,
  ProjectSprint,
  ProjectSprintCard,
  ProjectSprintColumn,
} from "../src/types/project";

// ---------------------------------------------------------------------------
// Setup
// ---------------------------------------------------------------------------

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const CONTENT_DIR = join(ROOT, "content", "projects");
const GENERATED_DIR = join(ROOT, "src", "generated", "projects");

const args = process.argv.slice(2);
const hasFlag = (name: string) => args.includes(`--${name}`);
const option = (name: string) => {
  const prefix = `--${name}=`;
  const arg = args.find((value) => value.startsWith(prefix));
  return arg?.slice(prefix.length);
};

const REMOTE_ONLY = hasFlag("remote");
const OFFLINE = hasFlag("offline");
const ONLY_PROJECT = option("project");
const VERBOSE = hasFlag("verbose");

const GITHUB_TOKEN = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || "";
const GITHUB_API = "https://api.github.com";
const GITHUB_HEADERS: Record<string, string> = {
  Accept: "application/vnd.github+json",
  "User-Agent": "rayane-portfolio-sync",
  ...(GITHUB_TOKEN ? { Authorization: `Bearer ${GITHUB_TOKEN}` } : {}),
};
let githubBlocked = false;

interface SyncDocSource {
  group: string;
  files?: string[];
  glob?: string;
}

interface SyncConfig {
  repo?: string;
  localPath?: string;
  branch?: string;
  roadmap?: string;
  kanban?: string;
  /** Machine-readable test status written by the project's CI. */
  automationStatus?: string;
  docs?: SyncDocSource[];
  /**
   * Display-only replacements applied to generated docs and progress text.
   * Repository slugs, local paths and link URLs are never rewritten, so the
   * GitHub links keep working while the site shows the current project name.
   */
  aliases?: Record<string, string>;
}

interface ProjectContent extends Project {
  sync?: SyncConfig;
}

interface AutomationStatus {
  total?: number;
  passed?: number;
  failed?: number;
  date?: string;
}

interface GitHubRepo {
  full_name: string;
  html_url: string;
  default_branch: string;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  pushed_at: string;
  language: string | null;
  description: string | null;
  private: boolean;
}

interface SyncContext {
  project: ProjectContent;
  repo: string | null;
  branch: string;
  localPath: string | null;
  source: "local" | "github" | "local+github";
  github: GitHubRepo | null;
}

interface PreviousGenerated {
  id?: string;
  repo?: string;
  syncedAt?: string;
  progress?: ProjectProgress;
  docs?: ProjectDocMeta[];
}

// ---------------------------------------------------------------------------
// Console helpers
// ---------------------------------------------------------------------------

const log = (...values: unknown[]) => console.log(...values);
const warn = (...values: unknown[]) => console.warn("  !", ...values);
const debug = (...values: unknown[]) => {
  if (VERBOSE) console.log("    ·", ...values);
};

// ---------------------------------------------------------------------------
// Generic helpers
// ---------------------------------------------------------------------------

const readJson = <T>(path: string): T | null => {
  try {
    return JSON.parse(readFileSync(path, "utf8")) as T;
  } catch {
    return null;
  }
};

const writeJson = (path: string, value: unknown) => {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, `${JSON.stringify(value, null, 2)}\n`, "utf8");
};

const toPosix = (value: string) => value.replace(/\\/g, "/");

const decodeEntities = (value: string) =>
  value
    .replace(/&#x([0-9a-f]+);/gi, (_, code: string) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCodePoint(Number(code)))
    .replace(/&nbsp;/gi, " ")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&amp;/gi, "&");

const stripMarkdown = (value: string) =>
  decodeEntities(value)
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]*>/g, "")
    .replace(/\*\*|__/g, "")
    .replace(/(^|\s)[*_]([^*_]+)[*_](?=\s|$)/g, "$1$2")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();

const slugify = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || "doc";

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const relativeToRoot = (path: string) => toPosix(relative(ROOT, path));

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Applies the project's display aliases (for example an old codename) to text.
 * Only rendered strings are touched; repository slugs and link URLs stay as-is.
 */
function applyAliases(value: string, context: SyncContext): string {
  const aliases = context.project.sync?.aliases;
  if (!aliases) return value;
  let text = value;
  for (const [from, to] of Object.entries(aliases)) {
    if (!from) continue;
    text = text.replace(new RegExp(escapeRegExp(from), "g"), to);
  }
  return text;
}

function applyAliasesToHtml(html: string, context: SyncContext): string {
  const aliases = context.project.sync?.aliases;
  if (!aliases) return html;
  // Rewrite HTML text nodes only, so href/src URLs keep pointing at the repo.
  const withText = html.replace(
    /(^|>)([^<]*)(<|$)/g,
    (_, open: string, text: string, close: string) =>
      `${open}${applyAliases(text, context)}${close}`
  );

  // Absolute repository URLs written in the source docs can still carry the old
  // slug after a GitHub rename. Normalize those href/src attributes too.
  let output = withText;
  for (const [from, to] of Object.entries(aliases)) {
    if (!from) continue;
    const slug = escapeRegExp(from);
    const pattern = new RegExp(
      `(https://(?:github\\.com|raw\\.githubusercontent\\.com)/[^/"\\s]+/)${slug}(?=[/"\\s])`,
      "gi"
    );
    output = output.replace(pattern, `$1${to}`);
  }
  return output;
}

function applyAliasesDeep<T>(value: T, context: SyncContext): T {
  if (!context.project.sync?.aliases) return value;
  if (typeof value === "string") return applyAliases(value, context) as unknown as T;
  if (Array.isArray(value)) {
    return value.map((item) => applyAliasesDeep(item, context)) as unknown as T;
  }
  if (value && typeof value === "object") {
    const output: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value)) {
      output[key] = key === "url" || key === "repo" ? item : applyAliasesDeep(item, context);
    }
    return output as T;
  }
  return value;
}

// ---------------------------------------------------------------------------
// Git / GitHub access
// ---------------------------------------------------------------------------

const git = (localPath: string, gitArgs: string[]): string | null => {
  try {
    return execFileSync("git", ["-C", localPath, ...gitArgs], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
      maxBuffer: 12 * 1024 * 1024,
    }).trim();
  } catch {
    return null;
  }
};

const parseRepo = (value?: string): string | null => {
  if (!value) return null;
  const match = value.match(/github\.com\/([^/]+)\/([^/#?]+)/i);
  if (match) return `${match[1]}/${match[2].replace(/\.git$/, "")}`;
  return /^[^/\s]+\/[^/\s]+$/.test(value) ? value : null;
};

async function githubApi<T>(path: string): Promise<T | null> {
  if (OFFLINE || !path || githubBlocked) return null;
  try {
    const response = await fetch(`${GITHUB_API}${path}`, { headers: GITHUB_HEADERS });
    if (!response.ok) {
      if (response.status === 401 || response.status === 403) {
        githubBlocked = true;
        warn(
          `GitHub API unavailable (${response.status}). ` +
            "Set GITHUB_TOKEN for higher limits; using cached and raw data for the rest of this run."
        );
      } else if (response.status !== 404) {
        warn(`GitHub API ${path} -> ${response.status}`);
      }
      return null;
    }
    return (await response.json()) as T;
  } catch (error) {
    warn(`GitHub API request failed: ${path}`, error instanceof Error ? error.message : error);
    return null;
  }
}

async function fetchGitHubRepo(repo: string): Promise<GitHubRepo | null> {
  return githubApi<GitHubRepo>(`/repos/${repo}`);
}

/** Resolve the default branch without the GitHub API (used when rate limited). */
function gitDefaultBranch(repo: string): string | null {
  try {
    const output = execFileSync(
      "git",
      ["ls-remote", "--symref", `https://github.com/${repo}.git`, "HEAD"],
      {
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
        timeout: 15_000,
      }
    );
    return output.match(/^ref:\s+refs\/heads\/(\S+)\s+HEAD/m)?.[1] ?? null;
  } catch {
    return null;
  }
}

async function fetchGitHubCommits(
  repo: string,
  perPage = 12
): Promise<ProjectActivity["commits"]> {
  const commits = await githubApi<
    Array<{
      sha: string;
      html_url: string;
      commit: { message: string; author?: { date?: string }; committer?: { date?: string } };
    }>
  >(`/repos/${repo}/commits?per_page=${perPage}`);

  return (commits ?? []).map((commit) => ({
    hash: commit.sha.slice(0, 7),
    date: (commit.commit.author?.date ?? commit.commit.committer?.date ?? "").slice(0, 10),
    message: commit.commit.message.split("\n")[0],
    url: commit.html_url,
  }));
}

async function fetchGitHubReleases(repo: string): Promise<ProjectRelease[] | null> {
  const releases = await githubApi<
    Array<{ tag_name: string; name: string; published_at: string; html_url: string; draft: boolean }>
  >(`/repos/${repo}/releases?per_page=6`);
  if (!releases) return null;

  return releases
    .filter((release) => !release.draft && release.published_at)
    .map((release) => ({
      tag: release.tag_name,
      name: release.name || release.tag_name,
      publishedAt: release.published_at.slice(0, 10),
      url: release.html_url,
    }));
}

async function fetchGitHubLanguages(
  repo: string
): Promise<ProjectActivity["languages"]> {
  const languages = await githubApi<Record<string, number>>(`/repos/${repo}/languages`);
  if (!languages) return undefined;
  const total = Object.values(languages).reduce((sum, value) => sum + value, 0);
  if (!total) return undefined;
  return Object.entries(languages)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, bytes]) => ({
      name,
      percent: Math.round((bytes / total) * 1000) / 10,
    }));
}

async function readRepoFile(context: SyncContext, path: string): Promise<string | null> {
  if (context.localPath) {
    const fullPath = join(context.localPath, path);
    if (existsSync(fullPath) && statSync(fullPath).isFile()) {
      return readFileSync(fullPath, "utf8");
    }
  }

  if (OFFLINE || !context.repo) return null;

  // Raw content works for public repositories and avoids API rate limits.
  const encodedPath = path.split("/").map(encodeURIComponent).join("/");
  try {
    const rawUrl = `https://raw.githubusercontent.com/${context.repo}/${context.branch}/${encodedPath}`;
    const response = await fetch(rawUrl, {
      headers: GITHUB_TOKEN ? { Authorization: `Bearer ${GITHUB_TOKEN}` } : {},
    });
    if (response.ok) return await response.text();
    debug(`raw ${response.status} ${path}`);
  } catch (error) {
    debug(`raw failed ${path}`, error);
  }

  if (!GITHUB_TOKEN) return null;

  const payload = await githubApi<{ content?: string; encoding?: string }>(
    `/repos/${context.repo}/contents/${encodedPath}?ref=${context.branch}`
  );
  if (!payload?.content) return null;
  return Buffer.from(payload.content, payload.encoding === "base64" ? "base64" : "utf8").toString(
    "utf8"
  );
}

// ---------------------------------------------------------------------------
// Local git activity
// ---------------------------------------------------------------------------

function localGitCommits(localPath: string): ProjectActivity["commits"] {
  const output = git(localPath, [
    "log",
    "-n",
    "12",
    "--date=short",
    "--pretty=format:%h%x1f%ad%x1f%s",
  ]);
  if (!output) return [];

  return output
    .split(/\r?\n/)
    .map((line) => line.split("\x1f"))
    .filter((parts) => parts.length >= 3)
    .map(([hash, date, ...message]) => ({
      hash,
      date,
      message: message.join(" "),
    }));
}

// ---------------------------------------------------------------------------
// Documentation: collection + rendering
// ---------------------------------------------------------------------------

interface ResolvedDoc {
  group: string;
  sourcePath: string;
  markdown: string;
  title: string;
}

const repoTreeCache = new Map<string, string[]>();

async function repoTree(context: SyncContext): Promise<string[]> {
  if (!context.repo || OFFLINE) return [];
  const cacheKey = `${context.repo}@${context.branch}`;
  const cached = repoTreeCache.get(cacheKey);
  if (cached) return cached;

  const tree = await githubApi<{
    tree?: Array<{ path: string; type: string }>;
    truncated?: boolean;
  }>(`/repos/${context.repo}/git/trees/${context.branch}?recursive=1`);

  if (!tree?.tree) return [];
  if (tree.truncated) warn(`repository tree truncated for ${context.repo}`);
  const files = tree.tree.filter((entry) => entry.type === "blob").map((entry) => entry.path);
  repoTreeCache.set(cacheKey, files);
  return files;
}

function walkFiles(dir: string): string[] {
  if (!existsSync(dir)) return [];
  const results: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(fullPath));
    } else if (entry.isFile()) {
      results.push(fullPath);
    }
  }
  return results;
}

function matchesGlob(filePath: string, pattern: string): boolean {
  const normalized = toPosix(filePath);
  const regexSource = pattern
    .split("/")
    .map((part) =>
      part
        .replace(/[.+^${}()|[\]\\]/g, "\\$&")
        .replace(/\*\*/g, ".*")
        .replace(/\*/g, "[^/]*")
        .replace(/\?/g, ".")
    )
    .join("/");
  return new RegExp(`^${regexSource}$`).test(normalized);
}

async function collectDocs(
  sources: SyncDocSource[] | undefined,
  context: SyncContext
): Promise<ResolvedDoc[]> {
  const resolved: ResolvedDoc[] = [];
  const seen = new Set<string>();

  const addFile = (group: string, path: string) => {
    const sourcePath = toPosix(normalize(path));
    if (seen.has(sourcePath) || !sourcePath.endsWith(".md")) return;

    let markdown: string | null = null;
    if (context.localPath) {
      const fullPath = join(context.localPath, sourcePath);
      if (existsSync(fullPath)) markdown = readFileSync(fullPath, "utf8");
    }
    // Remote markdown is fetched asynchronously below; we only register paths here.
    if (!markdown && !context.repo) return;
    seen.add(sourcePath);
    resolved.push({
      group,
      sourcePath,
      markdown: markdown ?? "",
      title: "",
    });
  };

  if (!sources?.length) {
    let readme = "README.md";
    if (!context.localPath && context.repo) {
      const files = await repoTree(context);
      readme = files.find((path) => /^readme\.md$/i.test(path)) ?? readme;
    }
    addFile("Overview", readme);
  } else {
    for (const source of sources) {
      if (source.files) {
        for (const path of source.files) addFile(source.group, path);
      }
      if (source.glob) {
        const globBase = source.glob.includes("/")
          ? source.glob.slice(0, source.glob.lastIndexOf("/"))
          : "";
        let files: string[] = [];
        if (context.localPath) {
          files = walkFiles(join(context.localPath, globBase))
            .map((path) => toPosix(relative(context.localPath as string, path)))
            .sort();
        } else {
          files = (await repoTree(context)).sort();
        }
        for (const path of files) {
          if (matchesGlob(path, source.glob)) addFile(source.group, path);
        }
      }
    }
  }

  return resolved;
}

async function hydrateDocsFromGitHub(
  docs: ResolvedDoc[],
  context: SyncContext
): Promise<ResolvedDoc[]> {
  if (!context.repo) return docs;

  const hydrated: ResolvedDoc[] = [];
  const queue = [...docs];
  const worker = async () => {
    while (queue.length) {
      const doc = queue.shift();
      if (!doc) return;
      if (doc.markdown) {
        hydrated.push(doc);
        continue;
      }
      const markdown = await readRepoFile(context, doc.sourcePath);
      if (markdown === null) {
        debug(`missing doc ${doc.sourcePath}`);
        continue;
      }
      hydrated.push({ ...doc, markdown });
    }
  };

  await Promise.all(Array.from({ length: 6 }, () => worker()));
  // Restore the configured order after concurrent fetching.
  const order = new Map(docs.map((doc, index) => [doc.sourcePath, index]));
  hydrated.sort(
    (a, b) => (order.get(a.sourcePath) ?? 0) - (order.get(b.sourcePath) ?? 0)
  );
  return hydrated;
}

function docTitle(markdown: string, sourcePath: string): string {
  const heading = markdown.match(/^#\s+(.+)$/m);
  if (heading) return stripMarkdown(heading[1]);
  return basename(sourcePath, extname(sourcePath)).replace(/[-_]/g, " ");
}

function renderMarkdown(
  markdown: string,
  context: SyncContext,
  docPath: string,
  docSlugs: Map<string, string>
): { html: string; headings: { id: string; text: string; level: number }[] } {
  const headings: { id: string; text: string; level: number }[] = [];
  const usedHeadingIds = new Map<string, number>();
  const renderer = new Renderer();

  renderer.heading = function ({ tokens, depth }) {
    const text = this.parser.parseInline(tokens);
    const plain = applyAliases(stripMarkdown(text), context);
    let id = slugify(plain);
    const count = usedHeadingIds.get(id) ?? 0;
    usedHeadingIds.set(id, count + 1);
    if (count > 0) id = `${id}-${count + 1}`;
    if (depth >= 2 && depth <= 3) headings.push({ id, text: plain, level: depth });
    return `<h${depth} id="${id}">${text}</h${depth}>\n`;
  };

  // Raw HTML in docs is treated as text; only Markdown-generated markup is trusted.
  renderer.html = ({ text }) => escapeHtml(text);

  const body = markdown
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "")
    .replace(/^#\s+.*\r?\n/, "")
    .trim();

  let html = marked.parse(body, { renderer, gfm: true, breaks: false }) as string;

  const sourceDir = dirname(docPath);
  const repo = context.repo;
  const branch = context.branch;

  const resolveRepoPath = (href: string) => {
    if (href.startsWith("/")) return null;
    const resolved = toPosix(normalize(join(sourceDir, href))).replace(/^\.\//, "");
    return resolved.startsWith("..") ? null : resolved;
  };

  html = html.replace(/<a\s+([^>]*?)href="([^"]*)"([^>]*)>/gi, (full, before, href, after) => {
    if (!href || href.startsWith("#") || /^(https?:|mailto:)/i.test(href)) return full;
    const [pathPart, hash = ""] = href.split("#");
    const resolved = resolveRepoPath(pathPart);
    if (!resolved) return full;

    const slug = docSlugs.get(resolved);
    if (slug) return `<a ${before}href="./${slug}${hash ? `#${hash}` : ""}"${after}>`;

    if (!repo) return full;
    const suffix = hash ? `#${hash}` : "";
    return `<a ${before}href="https://github.com/${repo}/blob/${branch}/${resolved}${suffix}"${after} target="_blank" rel="noopener noreferrer">`;
  });

  html = html.replace(/<img\s+([^>]*?)src="([^"]*)"([^>]*)>/gi, (full, before, src, after) => {
    if (!src || /^(https?:|data:)/i.test(src)) return full;
    if (!repo) return full;
    const resolved = resolveRepoPath(src);
    if (!resolved) return full;
    return `<img ${before}src="https://raw.githubusercontent.com/${repo}/${branch}/${resolved}"${after}>`;
  });

  return { html, headings };
}

function uniqueDocSlug(sourcePath: string, used: Set<string>): string {
  const name = basename(sourcePath, ".md");
  const parent = basename(dirname(sourcePath));
  const candidates = [slugify(name), slugify(`${parent}-${name}`)];

  for (const candidate of candidates) {
    if (!used.has(candidate)) {
      used.add(candidate);
      return candidate;
    }
  }

  let index = 2;
  while (used.has(`${slugify(name)}-${index}`)) index += 1;
  const slug = `${slugify(name)}-${index}`;
  used.add(slug);
  return slug;
}

async function generateDocs(
  projectId: string,
  context: SyncContext,
  previousDocs: ProjectDocMeta[]
): Promise<ProjectDocMeta[]> {
  let resolved = await collectDocs(context.project.sync?.docs, context);
  resolved = await hydrateDocsFromGitHub(resolved, context);

  if (!resolved.length) {
    if (previousDocs.length && (context.repo || context.localPath)) {
      warn(`no docs resolved; keeping ${previousDocs.length} cached docs`);
      return previousDocs;
    }
    rmSync(join(GENERATED_DIR, projectId, "docs"), { recursive: true, force: true });
    return [];
  }

  const docSlugs = new Map<string, string>();
  const usedSlugs = new Set<string>();
  for (const doc of resolved) {
    docSlugs.set(doc.sourcePath, uniqueDocSlug(doc.sourcePath, usedSlugs));
  }

  const docsDir = join(GENERATED_DIR, projectId, "docs");
  rmSync(docsDir, { recursive: true, force: true });
  mkdirSync(docsDir, { recursive: true });

  const index: ProjectDocMeta[] = [];
  const previousByPath = new Map(previousDocs.map((doc) => [doc.sourcePath, doc]));

  for (const doc of resolved) {
    const slug = docSlugs.get(doc.sourcePath);
    if (!slug) continue;
    const title = applyAliases(docTitle(doc.markdown, doc.sourcePath), context);
    const rendered = renderMarkdown(doc.markdown, context, doc.sourcePath, docSlugs);
    const html = applyAliasesToHtml(rendered.html, context);
    const headings = rendered.headings.map((heading) => ({
      ...heading,
      text: applyAliases(heading.text, context),
    }));
    const contentHash = createHash("sha1")
      .update(doc.markdown.replace(/\r\n/g, "\n"))
      .digest("hex")
      .slice(0, 12);
    const previous = previousByPath.get(doc.sourcePath);

    let updatedAt: string | undefined;
    if (context.localPath) {
      updatedAt = git(context.localPath, [
        "log",
        "-1",
        "--date=short",
        "--pretty=format:%ad",
        "--",
        doc.sourcePath,
      ]) ?? undefined;
    }
    // In remote mode, keep the precise local git date when the document body is
    // unchanged since the last committed sync. Otherwise fall back to repo push time.
    if (!updatedAt && previous?.updatedAt && previous.contentHash === contentHash) {
      updatedAt = previous.updatedAt;
    }
    updatedAt ??= context.github?.pushed_at.slice(0, 10);

    const meta: ProjectDocMeta = {
      slug,
      title,
      group: doc.group,
      sourcePath: doc.sourcePath,
      updatedAt,
      contentHash,
    };
    writeJson(join(docsDir, `${slug}.json`), {
      ...meta,
      html,
      headings,
    });
    index.push(meta);
  }

  writeJson(join(docsDir, "index.json"), index);
  debug(`wrote ${index.length} docs for ${projectId}`);
  return index;
}

// ---------------------------------------------------------------------------
// Markdown table helpers
// ---------------------------------------------------------------------------

interface MarkdownTable {
  headers: string[];
  rows: string[][];
}

function splitTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function isTableSeparator(line: string): boolean {
  return /^\|?[\s:|-]+\|?$/.test(line) && /-/.test(line);
}

function parseTables(markdown: string): MarkdownTable[] {
  const lines = markdown.split(/\r?\n/);
  const tables: MarkdownTable[] = [];
  for (let index = 0; index < lines.length; index += 1) {
    if (!lines[index].trim().startsWith("|")) continue;
    const block: string[] = [lines[index]];
    let cursor = index + 1;
    while (cursor < lines.length && lines[cursor].trim().startsWith("|")) {
      block.push(lines[cursor]);
      cursor += 1;
    }
    if (block.length >= 2 && isTableSeparator(block[1])) {
      const headers = splitTableRow(block[0]);
      const rows = block.slice(2).map(splitTableRow).filter((row) => row.length >= 2);
      tables.push({ headers, rows });
      index = cursor - 1;
    }
  }
  return tables;
}

function findTable(
  tables: MarkdownTable[],
  requiredHeaders: string[]
): MarkdownTable | null {
  return (
    tables.find((table) =>
      requiredHeaders.every((header) =>
        table.headers.some((value) => value.toLowerCase().includes(header.toLowerCase()))
      )
    ) ?? null
  );
}

const columnIndex = (table: MarkdownTable, header: string): number =>
  table.headers.findIndex((value) => value.toLowerCase().includes(header.toLowerCase()));

const normalizeStatus = (
  value: string
): ProjectMilestone["status"] => {
  const text = stripMarkdown(value).toLowerCase();
  if (text.includes("done") || text.includes("complete")) return "done";
  if (text.includes("progress") || text.includes("active")) return "in-progress";
  if (text.includes("not started") || text.includes("planned")) return "not-started";
  return "unknown";
};

// ---------------------------------------------------------------------------
// Roadmap + kanban parsing
// ---------------------------------------------------------------------------

function parseRoadmap(markdown: string): ProjectProgress["roadmap"] | null {
  const tables = parseTables(markdown);
  const metrics: ProjectMetric[] = [];
  const position = findTable(tables, ["Field", "Value"]);
  if (position) {
    for (const row of position.rows) {
      const label = stripMarkdown(row[0]);
      const value = stripMarkdown(row[1]);
      if (!label || !value || /^Field$/i.test(label)) continue;
      // Internal build paths and machine state are not useful on a public page.
      if (/^(build|working tree|core architecture)$/i.test(label)) continue;
      metrics.push({ label, value });
    }
  }

  const milestoneTable = findTable(tables, ["Milestone", "Status"]);
  const milestones: ProjectMilestone[] = [];
  if (milestoneTable) {
    const idIndex = columnIndex(milestoneTable, "ID");
    const nameIndex = columnIndex(milestoneTable, "Milestone");
    const targetIndex = columnIndex(milestoneTable, "Target");
    const confidenceIndex = columnIndex(milestoneTable, "Confidence");
    const statusIndex = columnIndex(milestoneTable, "Status");

    for (const row of milestoneTable.rows) {
      const statusLabel = stripMarkdown(row[statusIndex] ?? "");
      const name = stripMarkdown(row[nameIndex] ?? "");
      if (!name) continue;
      milestones.push({
        id: stripMarkdown(row[idIndex] ?? name),
        name,
        target: targetIndex >= 0 ? stripMarkdown(row[targetIndex] ?? "") || undefined : undefined,
        confidence:
          confidenceIndex >= 0
            ? stripMarkdown(row[confidenceIndex] ?? "") || undefined
            : undefined,
        status: normalizeStatus(statusLabel),
        statusLabel: statusLabel || undefined,
      });
    }
  }

  const lastUpdated = markdown.match(/\*\*Last updated:\*\*\s*([0-9-]+)/i)?.[1];
  const title = markdown.match(/^#\s+(.+)$/m)?.[1]?.trim();

  if (!milestones.length && !metrics.length) return null;
  return { title, lastUpdated, metrics, milestones };
}

function parseKanban(markdown: string): ProjectSprint | null {
  const lines = markdown.split(/\r?\n/);
  const headingIndex = lines.findIndex((line) =>
    /^##\s+.*current sprint/i.test(line)
  );
  if (headingIndex < 0) return null;

  let endIndex = lines.length;
  for (let index = headingIndex + 1; index < lines.length; index += 1) {
    if (/^##\s+/.test(lines[index])) {
      endIndex = index;
      break;
    }
  }

  const sectionLines = lines.slice(headingIndex, endIndex);
  const section = sectionLines.join("\n");
  const heading = sectionLines[0];
  const headingMatch = heading.match(/current sprint\s*[—:-]\s*([^(]+?)\s*\(([^)]+)\)/i);
  const sprintId = headingMatch?.[1]?.trim() || "Current sprint";
  const dates = headingMatch?.[2]?.trim();

  const goal = section.match(/\*\*Goal:\*\*\s*(.+)/i)?.[1]?.trim();
  const load = section.match(/\*\*Load:\*\*\s*(.+?)(?:\*\*WIP|$)/i)?.[1]?.trim();
  const wip = section.match(/\*\*WIP:\*\*\s*([^\n]+)/i)?.[1]?.trim();
  const nextAction = section.match(/\*\*Next action:\*\*\s*([\s\S]*?)(?=\n\*\*|\n\n|$)/i)?.[1]
    ?.replace(/\s+/g, " ")
    .trim();
  const exitCriteria = section.match(/\*\*[^*]*exit:\*\*\s*([\s\S]*?)(?=\n\*\*|\n\n|$)/i)?.[1]
    ?.replace(/\s+/g, " ")
    .trim();

  const table = findTable(parseTables(section), ["Backlog", "Done"]);
  if (!table) {
    return {
      id: sprintId,
      dates,
      goal,
      load,
      wip,
      nextAction,
      exitCriteria,
      columns: [],
      done: 0,
      total: 0,
    };
  }

  const columns: ProjectSprintColumn[] = table.headers.map((name) => ({
    name: stripMarkdown(name),
    cards: [],
  }));

  for (const row of table.rows) {
    row.forEach((cell, index) => {
      if (!columns[index]) return;
      const value = cell.trim();
      if (!value || value === "—" || value === "-") return;

      const chunks = value.split(/<br\s*\/?>/i).map((chunk) => chunk.trim()).filter(Boolean);
      for (const chunk of chunks) {
        const idMatch = chunk.match(/^\*\*([^*]+)\*\*/);
        const text = stripMarkdown(chunk);
        if (!text) continue;
        const card: ProjectSprintCard = { text };
        if (idMatch) card.id = stripMarkdown(idMatch[1]);
        columns[index].cards.push(card);
      }
    });
  }

  const allCards = columns.flatMap((column) => column.cards);
  const done = columns
    .filter((column) => /^done$/i.test(column.name))
    .reduce((sum, column) => sum + column.cards.length, 0);

  return {
    id: sprintId,
    dates,
    goal,
    load,
    wip,
    nextAction,
    exitCriteria,
    columns,
    done,
    total: allCards.length,
  };
}

// ---------------------------------------------------------------------------
// Progress assembly
// ---------------------------------------------------------------------------

function buildActivity(
  context: SyncContext,
  previous: ProjectProgress["activity"] | undefined
): ProjectActivity {
  const localCommits = context.localPath ? localGitCommits(context.localPath) : [];
  const branch = context.localPath
    ? git(context.localPath, ["rev-parse", "--abbrev-ref", "HEAD"]) ?? undefined
    : context.github?.default_branch;
  const commitsLast30Days = context.localPath
    ? Number(git(context.localPath, ["rev-list", "--count", "--since=30.days", "HEAD"]) ?? 0)
    : undefined;

  const commits =
    localCommits.length > 0
      ? localCommits.map((commit) => ({
          ...commit,
          url: context.repo ? `https://github.com/${context.repo}/commit/${commit.hash}` : undefined,
        }))
      : previous?.commits ?? [];

  return {
    commits,
    lastCommit: commits[0],
    commitsLast30Days,
    releases: previous?.releases ?? [],
    stars: context.github?.stargazers_count ?? previous?.stars,
    forks: context.github?.forks_count ?? previous?.forks,
    openIssues: context.github?.open_issues_count ?? previous?.openIssues,
    pushedAt: context.github?.pushed_at ?? previous?.pushedAt,
    languages: previous?.languages,
    branch,
  };
}

async function buildProgress(
  context: SyncContext,
  previous: ProjectProgress | undefined
): Promise<ProjectProgress> {
  const activity = buildActivity(context, previous?.activity);

  if (context.repo && !OFFLINE) {
    // Always refresh commits from GitHub. In remote mode the previous
    // generated commits are only a fallback for API failures; keeping them
    // when they exist made the activity feed freeze after the first sync.
    const remoteCommits = await fetchGitHubCommits(context.repo, 100);
    if (remoteCommits?.length) {
      const cutoff = Date.now() - 30 * 24 * 60 * 60 * 1000;
      const recentCount = remoteCommits.filter((commit) => {
        const time = Date.parse(commit.date);
        return Number.isFinite(time) && time >= cutoff;
      }).length;
      activity.commits = remoteCommits.slice(0, 12);
      activity.lastCommit = remoteCommits[0];
      // With 100 results the real 30-day total may be higher; hide the number
      // rather than display a truncated value as if it were exact.
      activity.commitsLast30Days = remoteCommits.length < 100 ? recentCount : undefined;
    } else if (!activity.commits.length) {
      warn(`no commits returned for ${context.repo}; keeping cached commits`);
    }

    // Releases and languages are independent of the repo metadata call, so
    // fetch them even when the repository lookup itself failed.
    const releases = await fetchGitHubReleases(context.repo);
    if (releases) activity.releases = releases;
    const languages = await fetchGitHubLanguages(context.repo);
    if (languages) activity.languages = languages;
  }

  const roadmapPath = context.project.sync?.roadmap;
  let roadmap = previous?.roadmap ?? null;
  if (roadmapPath) {
    const markdown = await readRepoFile(context, roadmapPath);
    const parsed = markdown ? parseRoadmap(markdown) : null;
    if (parsed) {
      roadmap = parsed;
    } else if (markdown === null) {
      warn(`roadmap not found: ${roadmapPath}; keeping cached roadmap`);
    }
  }

  const kanbanPath = context.project.sync?.kanban;
  let sprint = previous?.sprint ?? null;
  if (kanbanPath) {
    const markdown = await readRepoFile(context, kanbanPath);
    const parsed = markdown ? parseKanban(markdown) : null;
    if (parsed) {
      sprint = parsed;
    } else if (markdown === null) {
      warn(`kanban not found: ${kanbanPath}; keeping cached sprint`);
    }
  }

  // The roadmap's "Automation" row is human-maintained and can lag behind the
  // actual suite. When the project publishes a machine-readable status file
  // from CI, use it as the authoritative value for that metric.
  const automationPath = context.project.sync?.automationStatus;
  if (automationPath) {
    const rawStatus = await readRepoFile(context, automationPath);
    if (!rawStatus) {
      warn(`automation status not found: ${automationPath}; keeping roadmap metric`);
    } else {
      try {
        const status = JSON.parse(rawStatus) as AutomationStatus;
        const passed = Number(status.passed);
        const total = Number(status.total);
        if (Number.isFinite(passed) && Number.isFinite(total) && total > 0) {
          const failed = Number.isFinite(Number(status.failed))
            ? Number(status.failed)
            : Math.max(0, total - passed);
          const date = typeof status.date === "string" ? status.date : "";
          const value =
            failed > 0
              ? `${passed}/${total} · ${failed} failed${date ? ` (${date})` : ""}`
              : `${passed}/${total} Success${date ? ` (${date})` : ""}`;
          const metrics = [...(roadmap?.metrics ?? [])];
          const index = metrics.findIndex((metric) => metric.label.toLowerCase() === "automation");
          if (index >= 0) {
            metrics[index] = { ...metrics[index], value };
          } else {
            metrics.push({ label: "Automation", value });
          }
          roadmap = {
            title: roadmap?.title ?? "Roadmap",
            lastUpdated: roadmap?.lastUpdated ?? date,
            milestones: roadmap?.milestones ?? [],
            metrics,
          };
        } else {
          warn(`invalid automation status: ${automationPath}`);
        }
      } catch {
        warn(`invalid automation status JSON: ${automationPath}`);
      }
    }
  }

  return {
    syncedAt: new Date().toISOString(),
    source: context.source,
    branch: context.branch,
    roadmap: roadmap ?? undefined,
    sprint: sprint ?? undefined,
    activity,
  };
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function syncProject(filePath: string): Promise<boolean> {
  const project = readJson<ProjectContent>(filePath);
  if (!project?.id) {
    warn(`skipping invalid project file: ${relativeToRoot(filePath)}`);
    return false;
  }
  if (ONLY_PROJECT && project.id !== ONLY_PROJECT) return false;

  log(`• ${project.title} (${project.id})`);

  const sync = project.sync ?? {};
  const repo = parseRepo(sync.repo ?? project.github);
  const localCandidate = sync.localPath && existsSync(sync.localPath) ? sync.localPath : null;
  const localPath = REMOTE_ONLY ? null : localCandidate;
  if (sync.localPath && !REMOTE_ONLY && !localCandidate) {
    warn(`localPath not found: ${sync.localPath}; falling back to GitHub`);
  }

  const github = repo && !OFFLINE ? await fetchGitHubRepo(repo) : null;
  if (repo && !github && !OFFLINE) {
    warn(`could not read GitHub metadata for ${repo}; using cache/local git`);
  }

  const generatedDir = join(GENERATED_DIR, project.id);
  const previous = readJson<PreviousGenerated>(join(generatedDir, "index.json"));
  const fallbackBranch =
    repo && !sync.branch && !github?.default_branch ? gitDefaultBranch(repo) : null;

  const context: SyncContext = {
    project,
    repo,
    branch:
      sync.branch ||
      github?.default_branch ||
      fallbackBranch ||
      previous?.progress?.branch ||
      "main",
    localPath,
    source: localPath ? (repo ? "local+github" : "local") : repo ? "github" : "local",
    github,
  };

  const docs = await generateDocs(project.id, context, previous?.docs ?? []);
  const progress = applyAliasesDeep(await buildProgress(context, previous?.progress), context);

  writeJson(join(generatedDir, "index.json"), {
    id: project.id,
    repo,
    syncedAt: progress.syncedAt,
    source: context.source,
    progress,
    docs,
  });

  const sprint = progress.sprint;
  const sprintLabel = sprint
    ? ` · ${sprint.id}${sprint.total ? ` (${sprint.done}/${sprint.total} done)` : ""}`
    : "";
  const milestone = progress.roadmap?.milestones.find((item) => item.status === "in-progress");
  const milestoneLabel = milestone ? ` · ${milestone.id} ${milestone.name}` : "";
  log(
    `  ✓ ${docs.length} docs · ${progress.activity.commits.length} commits · ` +
      `${progress.activity.releases.length} releases${sprintLabel}${milestoneLabel}`
  );
  return true;
}

async function main() {
  if (!existsSync(CONTENT_DIR)) {
    throw new Error(`content directory not found: ${CONTENT_DIR}`);
  }

  const projectFiles = readdirSync(CONTENT_DIR)
    .filter((name) => name.endsWith(".json") && !name.startsWith("_"))
    .map((name) => join(CONTENT_DIR, name))
    .sort();

  if (!projectFiles.length) {
    throw new Error(`no project files found in ${CONTENT_DIR}`);
  }

  if (!GITHUB_TOKEN && !OFFLINE) {
    log("i No GITHUB_TOKEN set — using anonymous GitHub API (rate limited).");
  }

  const start = Date.now();
  let synced = 0;
  let failed = 0;

  for (const file of projectFiles) {
    try {
      if (await syncProject(file)) synced += 1;
    } catch (error) {
      failed += 1;
      console.error(`  ✗ ${relativeToRoot(file)}`, error);
    }
  }

  log("");
  log(
    `Synced ${synced} project${synced === 1 ? "" : "s"} in ${(
      (Date.now() - start) / 1000
    ).toFixed(1)}s${failed ? ` (${failed} failed)` : ""}.`
  );
  log(`Output: ${relativeToRoot(GENERATED_DIR)}`);

  if (failed) process.exitCode = 1;
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
