# Generated sync output

Everything under `src/generated/` is produced by `npm run sync:projects`.
Do not edit these files by hand — change `content/projects/*.json` (the source of
truth) and re-run the sync.

- `src/generated/projects/<id>/index.json` — GitHub/git activity, roadmap and sprint state.
- `src/generated/projects/<id>/docs/<slug>.json` — one rendered documentation page.
- `src/generated/projects/<id>/docs/index.json` — documentation index.

Generated files are committed so CI builds stay deterministic even without network
access. The scheduled workflow refreshes them from GitHub before deploying.
