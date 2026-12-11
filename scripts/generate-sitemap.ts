// Runs before `vite dev` and `vite build` (predev/prebuild hooks); writes
// public/sitemap.xml and public/llms.txt from the project content + generated docs.

import { existsSync, readFileSync, readdirSync, writeFileSync } from "fs";
import { resolve } from "path";

const BASE_URL = "https://rayanebenabdeljalil.com";
const CONTENT_DIR = resolve("content/projects");
const GENERATED_DIR = resolve("src/generated/projects");

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

interface ProjectContent {
  id: string;
  title: string;
  description: string;
  statusLabel?: string;
  github?: string;
  order?: number;
  sync?: { aliases?: Record<string, string> };
}

interface ProjectDocMeta {
  slug: string;
  title: string;
}

const projects: ProjectContent[] = readdirSync(CONTENT_DIR)
  .filter((name) => name.endsWith(".json") && !name.startsWith("_"))
  .map((name) => JSON.parse(readFileSync(resolve(CONTENT_DIR, name), "utf8")) as ProjectContent)
  .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));

const docsFor = (projectId: string): ProjectDocMeta[] => {
  const indexPath = resolve(GENERATED_DIR, projectId, "docs", "index.json");
  if (!existsSync(indexPath)) return [];
  return JSON.parse(readFileSync(indexPath, "utf8")) as ProjectDocMeta[];
};

const entries: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/fr", changefreq: "weekly", priority: "1.0" },
  ...projects.flatMap((project) => [
    {
      path: `/project/${project.id}`,
      changefreq: "weekly" as const,
      priority: "0.8",
    },
    {
      path: `/fr/project/${project.id}`,
      changefreq: "weekly" as const,
      priority: "0.8",
    },
    ...docsFor(project.id).flatMap((doc) => [
      {
        path: `/project/${project.id}/docs/${doc.slug}`,
        changefreq: "monthly" as const,
        priority: "0.6",
      },
      {
        path: `/fr/project/${project.id}/docs/${doc.slug}`,
        changefreq: "monthly" as const,
        priority: "0.6",
      },
    ]),
  ]),
];

function generateSitemap(items: SitemapEntry[]) {
  const urls = items.map((entry) =>
    [
      `  <url>`,
      `    <loc>${BASE_URL}${entry.path}</loc>`,
      entry.changefreq ? `    <changefreq>${entry.changefreq}</changefreq>` : null,
      entry.priority ? `    <priority>${entry.priority}</priority>` : null,
      `  </url>`,
    ]
      .filter(Boolean)
      .join("\n")
  );

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...urls,
    `</urlset>`,
  ].join("\n");
}

function generateLlmsTxt() {
  const lines: string[] = [
    "# Rayane Benabdeljalil — Portfolio",
    "",
    "> Portfolio of Rayane Benabdeljalil — founder of Havoc Interactive, game developer, community manager and musician. Shipped games, technical projects, live development dashboards and repository documentation.",
    "",
    "## Pages",
    "",
    "- [Home](/): Bio, skills, featured projects and contact.",
    "- [Projects](/#projects): Featured and archived game development projects.",
    "- [Version française](/fr): Portfolio en français.",
    "",
    "## Projects",
    "",
  ];

  for (const project of projects) {
    const docs = docsFor(project.id);
    const status = project.statusLabel ? ` (${project.statusLabel})` : "";
    const github =
      project.github &&
      !Object.keys(project.sync?.aliases ?? {}).some((alias) =>
        project.github?.toLowerCase().includes(alias.toLowerCase())
      )
        ? ` Repo: ${project.github}`
        : "";
    const docsInfo = docs.length
      ? ` Docs: ${docs.length} page${docs.length === 1 ? "" : "s"} at /project/${project.id}/docs/${docs[0].slug}.`
      : "";
    lines.push(
      `- [${project.title}](/project/${project.id}): ${project.description}${status}.${github}${docsInfo}`
    );
  }

  lines.push("");
  return lines.join("\n");
}

writeFileSync(resolve("public/sitemap.xml"), generateSitemap(entries));
writeFileSync(resolve("public/llms.txt"), generateLlmsTxt());
console.log(`sitemap.xml written (${entries.length} entries)`);
console.log(`llms.txt written (${projects.length} projects)`);
