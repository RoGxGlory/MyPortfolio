import type { Project, ProjectDocMeta, ProjectProgress } from "@/types/project";
import type { Lang } from "@/types/career";

interface GeneratedProject {
  id: string;
  repo?: string;
  syncedAt?: string;
  progress?: ProjectProgress;
  docs?: ProjectDocMeta[];
}

const contentModules = import.meta.glob<{ default: Project }>(
  "../../content/projects/*.json",
  { eager: true }
);

const generatedModules = import.meta.glob<{ default: GeneratedProject }>(
  "../generated/projects/*/index.json",
  { eager: true }
);

const generatedById = new Map<string, GeneratedProject>(
  Object.values(generatedModules).map((module) => [module.default.id, module.default])
);

/** Prefix local asset paths with Vite's base URL (GitHub Pages / custom domain). */
export const withBase = (path?: string): string | undefined => {
  if (!path) return path;
  if (/^(https?:)?\/\//.test(path) || path.startsWith("data:")) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
};

export const projects: Project[] = Object.values(contentModules)
  .map((module) => {
    const content = module.default;
    const generated = generatedById.get(content.id);
    return {
      ...content,
      image: withBase(content.image),
      gallery: content.gallery?.map(withBase),
      repo: generated?.repo,
      syncedAt: generated?.syncedAt,
      progress: generated?.progress,
      docs: generated?.docs,
    };
  })
  .sort(
    (a, b) =>
      (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER) ||
      a.title.localeCompare(b.title)
  );

export const getProject = (id?: string, lang: Lang = "en"): Project | undefined => {
  const project = projects.find((item) => item.id === id);
  if (!project || lang === "en") return project;
  const translation = project.translations?.fr;
  return translation ? { ...project, ...translation } : project;
};

export const projectsFor = (lang: Lang): Project[] =>
  projects.map((project) => getProject(project.id, lang) ?? project);
