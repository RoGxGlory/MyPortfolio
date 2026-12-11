// GitHub Pages serves 404.html for unknown paths. Copying the built SPA entry
// point there lets deep links (project pages and documentation) boot React Router
// instead of returning a hard 404.
import { copyFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const index = resolve("dist/index.html");
const fallback = resolve("dist/404.html");

if (existsSync(index)) {
  copyFileSync(index, fallback);
  console.log("dist/404.html written (SPA fallback)");
} else {
  console.warn("dist/index.html not found; skipped SPA fallback");
}
