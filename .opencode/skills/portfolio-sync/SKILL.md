---
name: portfolio-sync
description: "Add or refresh a portfolio project from its local repository or GitHub: project content, cover image, progress dashboard, roadmap/kanban parsing, and published documentation."
argument-hint: "[project id or repository]"
user-invocable: true
allowed-tools: Read, Glob, Grep, Write, Edit, Bash
---

# Refresh the portfolio from project repositories

Use this workflow when the user asks to add a project to the portfolio, refresh an
existing project, or "sync the site with GitHub".

## Source of truth

- **Manual project content:** `content/projects/<id>.json`
- **Generated data:** `src/generated/projects/<id>/` — never edit by hand.
- **Cover images:** `public/ProjectsImages/`
- **Sync engine:** `scripts/sync-projects.ts`

## Add a new project

1. Inspect the repository and find its documentation:
   - `README.md`
   - `production/ROADMAP.md` and `production/KANBAN.md` (if present)
   - `design/gdd/*.md`, `Docs/architecture/adr-*.md` (if present)
2. Create `content/projects/<id>.json` with the narrative fields:
   `id`, `title`, `description`, `fullDescription`, `detailedFeatures`,
   `technicalChallenges`, `myRole`, `tags`, `image`, `gradient`, `github`,
   `status`, `statusLabel`, `featured`, `order`.
   Add `translations.fr` with the same narrative fields (French), and choose a
   `detailLevel`:
   - `full`: complete page with details, progress and docs.
   - `medium`: complete narrative/details, used for larger student or community projects.
   - `compact`: short description + links; hides features, challenges, role, docs and progress.
3. Add the `sync` block:
   ```json
   "sync": {
     "repo": "owner/repo",
     "localPath": "F:/Dev/MyProject",
     "branch": "main",
     "roadmap": "production/ROADMAP.md",
     "kanban": "production/KANBAN.md",
     "docs": [
       { "group": "Overview", "files": ["README.md"] },
       { "group": "Production", "files": ["production/ROADMAP.md", "production/BACKLOG.md"] },
       { "group": "Design", "glob": "design/gdd/*.md" }
     ]
   }
   ```
   `localPath` is optional but gives accurate commits, per-doc dates, and offline docs.
4. Put a cover image in `public/ProjectsImages/` (1280×720 JPEG preferred).
5. Run `npm run sync:projects -- --project=<id>`.
6. Run `npm run build` and verify the project page + a docs page in the browser,
   in **both** `/` (English) and `/fr` (French).

## Refresh everything

```sh
npm run sync:projects            # local repos when configured, GitHub otherwise
npm run sync:projects:remote     # GitHub only (CI mode)
```

Use `GITHUB_TOKEN` for private repos or to avoid anonymous rate limits.

## Rules

- The site is bilingual: English at `/`, French at `/fr`. Every project and docs
  route must work in both languages.
- Generated files are committed, so a build works without network access.
- Project detail pages show a progress dashboard only when sync data contains
  roadmap, sprint, commits, releases, or stars.
- Docs are lazy-loaded per page. Keep the docs config curated; 50–100 docs is fine.
  Technical docs stay in the repository source language; FR docs pages show a notice.
- Do not publish internal build paths. The roadmap parser drops `Build` and
  `Working tree` metrics automatically.
- If a repository still uses an internal codename, set `sync.aliases` in the
  project JSON so generated docs and progress show the public project name. Only
  rendered text is replaced; repository URLs keep working.
- Markdown raw HTML is escaped at build time. Relative doc links are rewritten to
  site routes, and other repo links point to GitHub.
- The CV PDFs are user-owned binaries: do not modify them without an explicit request.
- Every UI change is verified with a browser screenshot before being called done.
