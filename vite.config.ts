import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// GitHub Pages serves a project site under /<repo>/ unless a custom domain is
// configured, in which case it serves from the domain root. The deploy workflow
// passes the Pages `base_path` output through DEPLOY_BASE so the same build
// works for both. Local builds keep the root base unless DEPLOY_TARGET=gh-pages.
const normalizeBase = (value?: string): string | undefined => {
  if (value === undefined) return undefined;
  if (!value || value === "/") return "/";
  return value.endsWith("/") ? value : `${value}/`;
};

export default defineConfig(({ mode }) => {
  const deploymentBase = normalizeBase(process.env.DEPLOY_BASE);

  return {
    base:
      deploymentBase ??
      (mode === "production" && process.env.DEPLOY_TARGET === "gh-pages"
        ? "/MyPortfolio/"
        : "/"),
    server: {
      host: "::",
      port: 8080,
    },
    plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
