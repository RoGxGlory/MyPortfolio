# Portfolio project sync

How the portfolio stays up to date with project repositories, and how to add a new
project.

## The idea

The site has two layers:

| Layer | Location | Owner |
|---|---|---|
| Curated project content | `content/projects/<id>.json` | You / the agent |
| Live repository data | `src/generated/projects/<id>/` | `scripts/sync-projects.ts` |

A project page combines both. The **progress dashboard** comes from git/GitHub and,
when the repository has a `production/ROADMAP.md` / `production/KANBAN.md`, from
parsed milestones and the current sprint. The **documentation reader** is generated
from selected Markdown files in the repository.

```text
content/projects/*.json
        │  (repo, localPath, roadmap, kanban, docs config)
        ▼
scripts/sync-projects.ts ──► local git / GitHub API / raw files
        │
        ├─ src/generated/projects/<id>/index.json      progress + docs index
        └─ src/generated/projects/<id>/docs/*.json     rendered Markdown pages
        │
        ▼
src/data/projects.ts ──► React pages
        │
        ├─ /project/<id>              dashboard + docs hub
        └─ /project/<id>/docs/<slug>  lazy-loaded documentation reader
```

## Commands

```sh
npm run sync:projects                 # all projects; local repos when configured
npm run sync:projects -- --project=lamplighter
npm run sync:projects:remote          # GitHub only (CI mode)
npm run sync:projects -- --offline    # no network calls, use local/cached data
npm run build                         # validates and builds the site
```

Set `GITHUB_TOKEN` (or `GH_TOKEN`) to read private repositories and avoid the
anonymous GitHub API rate limit.

## Bilingual routes

- English: `/`, `/project/<id>`, `/project/<id>/docs/<slug>`
- French: `/fr`, `/fr/project/<id>`, `/fr/project/<id>/docs/<slug>`

The language is inferred from the path. The header language toggle preserves the
current route and slug. Project narrative copy comes from `translations.fr` in
`content/projects/<id>.json`; shared UI and career copy live in `src/i18n/` and
`src/data/career.ts`.

Technical documentation stays in the repository source language. French docs
pages show a notice and keep the source document titles.

`npm run build` generates a static route shell for every sitemap URL in both
languages, so deep links return HTTP 200 instead of the GitHub Pages 404 fallback.

## Add a project

1. **Create `content/projects/<id>.json`.** The narrative fields are the same as the
   site’s `Project` type:
   `id`, `title`, `description`, `fullDescription`, `detailedFeatures`,
   `technicalChallenges`, `myRole`, `tags`, `image`, `gradient`, `github`, `status`,
   `statusLabel`, `featured`, `order`.
   Add `translations.fr` for the French copy, and `detailLevel`:
   - `full` (default): complete project page with details, progress and docs.
   - `medium`: complete narrative and details, used for larger student or community
     projects.
   - `compact`: short description + links; hides features, challenges, role, docs and
     progress (used for small student projects).
2. **Add the sync block.**

   ```json
   "sync": {
     "repo": "RoGxGlory/MyProject",
     "localPath": "F:/Dev/MyProject",
     "branch": "main",
     "roadmap": "production/ROADMAP.md",
     "kanban": "production/KANBAN.md",
     "automationStatus": "production/automation-status.json",
     "aliases": { "OldCodename": "Public Name" },
     "docs": [
       { "group": "Overview", "files": ["README.md"] },
       { "group": "Production", "files": ["production/ROADMAP.md", "production/KANBAN.md", "production/BACKLOG.md"] },
       { "group": "Design · GDD", "glob": "design/gdd/*.md" },
       { "group": "Architecture · ADR", "glob": "Docs/architecture/adr-*.md" }
     ]
   }
   ```

   | Field | Required | Purpose |
   |---|---|---|
   | `repo` | yes for GitHub sync | `owner/name`; also inferred from `github`. |
   | `localPath` | no | Enables local git commits, per-doc git dates, offline docs. |
   | `branch` | no | Defaults to the repository default branch. |
   | `roadmap` | no | Markdown roadmap with a milestone table. |
   | `kanban` | no | Markdown kanban with a “Current Sprint” table. |
   | `automationStatus` | no | JSON written by the project's CI (`total`, `passed`, `failed`, `date`); overrides the roadmap's `Automation` metric so it reflects the latest test run. |
   | `docs` | no | Publish selected Markdown files. Defaults to `README.md`. |
   | `docs[].files` | — | Exact repository-relative paths. |
   | `docs[].glob` | — | Simple glob; works locally and through the GitHub tree API. |
   | `aliases` | no | Display-only replacements (old codename → public name) in generated docs and progress text. Repository slugs and link URLs are left untouched. |

3. **Add a cover image** to `public/ProjectsImages/` (1280×720 JPEG is ideal) and
   reference it as `ProjectsImages/MyProject.jpg` (no leading slash; `BASE_URL` is
   added automatically).
4. **Run the sync** for that project:

   ```sh
   npm run sync:projects -- --project=my-project
   ```

5. **Build and verify**:

   ```sh
   npm run build
   ```

   Then open `/project/my-project` and `/project/my-project/docs/<first-doc>` and
   confirm the dashboard, docs navigation, and internal doc links.

## What the sync produces

`src/generated/projects/<id>/index.json`:

- `syncedAt`, `source` (`local`, `github`, `local+github`), `branch`, `repo`;
- `progress.roadmap` — metrics, milestones (`done`, `in-progress`, `not-started`);
- `progress.sprint` — current sprint goal, dates, load, WIP, board columns, done/total;
- `progress.activity` — recent commits, last commit, releases, stars, forks, issues,
  languages, 30-day commit count;
- `docs` — titles, groups, source paths, and last-updated dates.

`src/generated/projects/<id>/docs/<slug>.json`:

- rendered HTML, a heading outline, and the source metadata. Loaded lazily by the
  React router, so a repository with 80 docs does not bloat the main bundle.

## Roadmap and kanban parsing

The parser is deliberately tolerant and driven by Markdown tables:

- **Milestones**: a table whose headers include `Milestone` and `Status`. Statuses are
  normalised to done / in progress / not started.
- **Current position**: a `Field | Value` table. `Build`, `Working tree`, and
  `Core architecture` are filtered out of the public page.
- **Current sprint**: the `## … Current Sprint …` section of the kanban. The board
  table’s columns become the dashboard columns, and `Done / total` drives the bar.
- Missing files fall back to the last generated value instead of blanking the page.

If a repository uses a different format, adapt `parseRoadmap` / `parseKanban` in
`scripts/sync-projects.ts`; the rest of the pipeline is independent.

## Documentation rendering

- Markdown is rendered at sync time with `marked` (GFM tables, code blocks).
- Raw HTML blocks are escaped, so repository content cannot inject scripts.
- The first `# Title` becomes the page title and is removed from the body.
- Relative links to other published docs become `./<slug>` and are intercepted by
  React Router (no full reload).
- Relative links to other repository files become GitHub blob URLs; relative images
  become `raw.githubusercontent.com` URLs.
- A heading outline is generated for the “On this page” sidebar.

## Automation

`.github/workflows/sync-portfolio.yml` runs:

- **daily at 05:17 UTC**;
- **manually** via `workflow_dispatch`;
- **instantly** via `repository_dispatch` (`event_type: portfolio-sync`).

It syncs every repository from GitHub, builds, and deploys to GitHub Pages. It does
not commit generated data back; the local generated files remain the committed
snapshot so normal CI builds work without network access.

The workflow uses `GITHUB_TOKEN`, or an optional `PORTFOLIO_SYNC_TOKEN` secret if
you need to read private project repositories. A fine-grained PAT with read access
to those repositories is enough; add it as a repository secret named
`PORTFOLIO_SYNC_TOKEN`.

### Optional instant refresh from a project repository

In the project repository, add a secret `PORTFOLIO_DISPATCH_TOKEN` (a token allowed to
dispatch to `RoGxGlory/MyPortfolio`) and this workflow:

```yaml
name: Notify portfolio
on:
  push:
    branches: [main]
jobs:
  notify:
    runs-on: ubuntu-latest
    steps:
      - uses: peter-evans/repository-dispatch@v3
        with:
          token: ${{ secrets.PORTFOLIO_DISPATCH_TOKEN }}
          repository: RoGxGlory/MyPortfolio
          event-type: portfolio-sync
```

## Troubleshooting

| Symptom | Cause / fix |
|---|---|
| No dashboard on a project page | No roadmap/sprint/commits/releases/stars in generated data. Check `src/generated/projects/<id>/index.json`. |
| Docs missing in CI but present locally | A glob was used; remote mode needs the tree API. Make sure `GITHUB_TOKEN` is set and the repository is accessible. |
| 403 from GitHub | Anonymous rate limit. Set `GITHUB_TOKEN`. |
| Local path not found | `sync.localPath` is wrong; the script falls back to GitHub. |
| Doc links reload the page | The link was not in the published doc set, so it points to GitHub. |
| Sitemap lacks docs | Run `npm run build` (or `predev`) to regenerate `public/sitemap.xml`. |
| Generated files edited by mistake | Change the source repo or `content/projects/*.json`, then re-run the sync. |

## Security notes

- Documentation content is untrusted input. Raw HTML is escaped; links are rewritten
  deterministically; generated docs are served as static React content.
- Never commit `GITHUB_TOKEN`. The workflow uses the built-in secret.
- `localPath` appears in `content/projects/*.json` but is never rendered on the site.

## Custom domain (GitHub Pages)

Production is **https://rayanebenabdeljalil.com**, served by GitHub Pages.

### Build base

GitHub Pages serves a project site under `/MyPortfolio/` when no custom domain is
configured. Production now uses the custom domain, so both deploy workflows build
with `DEPLOY_BASE=/` and Vite emits root-relative asset URLs. The project URL
(`rogxglory.github.io/MyPortfolio/`) redirects to the custom domain.

The `configure-pages` action is still used for Pages metadata and deployment.

`public/CNAME` contains `rayanebenabdeljalil.com`. The custom domain itself is set
once in **Repository → Settings → Pages** (the workflow token cannot update Pages
settings, so this is intentionally not attempted from CI).

### Cloudflare DNS

The zone is on Cloudflare. In **DNS → Records**:

| Type | Name | Content | Proxy |
|---|---|---|---|
| A | `@` | `185.199.108.153` | **DNS only** |
| A | `@` | `185.199.109.153` | **DNS only** |
| A | `@` | `185.199.110.153` | **DNS only** |
| A | `@` | `185.199.111.153` | **DNS only** |
| AAAA | `@` | `2606:50c0:8000::153` | **DNS only** |
| AAAA | `@` | `2606:50c0:8001::153` | **DNS only** |
| AAAA | `@` | `2606:50c0:8002::153` | **DNS only** |
| AAAA | `@` | `2606:50c0:8003::153` | **DNS only** |
| CNAME | `www` | `rogxglory.github.io` | **DNS only** |

Delete the old Lovable A/AAAA/CNAME records for `@` and `www`. Keep MX, TXT,
SPF/DKIM/DMARC and any verification records untouched. Set the proxy to **DNS
only** (grey cloud) for the GitHub records, at least until GitHub has issued the
certificate. Cloudflare proxying can be re-enabled later with SSL mode **Full
(strict)**, but DNS-only is the simplest reliable setup.

### GitHub Pages settings

In **Repository → Settings → Pages**:

1. Set **Custom domain** to `rayanebenabdeljalil.com`.
2. Wait for the DNS check to pass.
3. Enable **Enforce HTTPS** once the certificate is available.

If GitHub shows a `_github-pages-challenge-rogxglory` TXT record, add it in
Cloudflare (DNS only) and click **Verify**.

### Verification

```sh
# DNS should return GitHub Pages IPs, not Cloudflare proxy IPs
Resolve-DnsName rayanebenabdeljalil.com -Type A
Resolve-DnsName www.rayanebenabdeljalil.com

# The live site and a deep link must render the new build
curl -I https://rayanebenabdeljalil.com/
curl -I https://rayanebenabdeljalil.com/project/lamplighter
```

The postbuild script (`scripts/copy-spa-fallback.mjs`) writes `404.html` and a
static route shell (`index.html`) for every sitemap URL. GitHub Pages therefore
serves project and documentation deep links with HTTP 200, not the 404 fallback.

A newly issued certificate can take from a few minutes up to 24 hours. Until then,
the domain may show a certificate warning or the previous Lovable site.
