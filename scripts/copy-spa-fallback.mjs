// GitHub Pages serves 404.html for unknown paths. Copying the built SPA entry
// point there lets deep links boot React Router instead of returning a hard 404.
//
// Additionally, create a route shell (a copy of index.html) for every URL in the
// sitemap. GitHub Pages then serves /project/<id>/ and /project/<id>/docs/<slug>/
// with HTTP 200 instead of a 404 fallback, which is better for crawlers and for
// direct links opened outside the SPA.
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const SITE_URL = "https://rayanebenabdeljalil.com";
const index = resolve("dist/index.html");
const fallback = resolve("dist/404.html");

if (!existsSync(index)) {
  console.warn("dist/index.html not found; skipped SPA fallback and route shells");
  process.exit(0);
}

const html = readFileSync(index, "utf8");
copyFileSync(index, fallback);
console.log("dist/404.html written (SPA fallback)");

const sitemapPath = resolve("public/sitemap.xml");
if (!existsSync(sitemapPath)) {
  console.warn("public/sitemap.xml not found; skipped route shells");
  process.exit(0);
}

const paths = Array.from(
  readFileSync(sitemapPath, "utf8").matchAll(
    new RegExp(`<loc>${SITE_URL.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^<]*)</loc>`, "g")
  )
)
  .map((match) => match[1])
  .filter((path) => path && path !== "/");

let written = 0;
for (const path of paths) {
  const clean = path.replace(/^\/+/, "").replace(/\/+$/, "");
  if (!clean) continue;
  const outputDir = resolve("dist", clean);
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(resolve(outputDir, "index.html"), html, "utf8");
  written += 1;
}

console.log(`dist route shells written (${written} routes)`);
