# Rayane Benabdeljalil — Portfolio

Portfolio website for Rayane Benabdeljalil: shipped games, technical projects, and live
project documentation pulled from the source repositories.

- **Stack:** Vite, React, TypeScript, Tailwind CSS, shadcn/ui, React Router.
- **Live site:** https://rayanebenabdeljalil.com
- **Languages:** English at `/`, French at `/fr`; project content includes `translations.fr`.
- **Project index:** `content/projects/*.json`
- **Generated sync data:** `src/generated/projects/` (commit it; do not edit by hand)

## Development

```sh
npm install
npm run dev        # http://localhost:8080
npm run sync:projects
npm run build
npm run preview
```

## Syncing projects

Project pages combine curated content with live repository data:

- recent commits, releases, languages and repository stats from git/GitHub;
- parsed milestones and the current sprint from `production/ROADMAP.md` and
  `production/KANBAN.md`;
- repository documentation rendered as browsable pages at
  `/project/<id>/docs/<slug>`.

```sh
npm run sync:projects                  # all projects (local repos first)
npm run sync:projects -- --project=lamplighter
npm run sync:projects:remote           # GitHub only (CI mode)
```

Set `GITHUB_TOKEN` for private repositories or to avoid anonymous API rate limits.

A scheduled GitHub Actions workflow (`.github/workflows/sync-portfolio.yml`) refreshes
every project daily and deploys the site. See `docs/PORTFOLIO_SYNC.md` for the full
workflow, JSON schema, docs configuration, and troubleshooting.

## Adding a project

1. Create `content/projects/<id>.json` with the narrative fields and a `sync` block.
   Add `translations.fr` for the French copy and a `detailLevel` (`full`, `medium` or
   `compact`) to control how much is shown for student/archived projects.
2. Add a cover image under `public/ProjectsImages/`.
3. Run `npm run sync:projects -- --project=<id>`.
4. Build and verify the project page and a docs page in **both** `/` and `/fr`.
5. Commit the content, generated data, and image.

Agents should follow `AGENTS.md` and `.opencode/skills/portfolio-sync/SKILL.md`.

## Deployment

Pushes to `main` deploy to GitHub Pages via
`.github/workflows/jekyll-gh-pages.yml`. The build copies `dist/index.html` to
`dist/404.html` and generates a static route shell for every sitemap URL, so deep
links such as `/project/lamplighter` and `/project/lamplighter/docs/roadmap` return
HTTP 200 and boot the SPA.

### Custom domain

The canonical domain is **https://rayanebenabdeljalil.com**. `public/CNAME` declares
the domain and the deploy workflows build with a root base (`DEPLOY_BASE=/`) so assets
and deep links resolve from the domain root.

Cloudflare DNS must point the apex to GitHub Pages and `www` to
`rogxglory.github.io` (DNS-only), and the old Lovable records must be removed. See
`docs/PORTFOLIO_SYNC.md` → “Custom domain” for the exact records and verification
steps.
