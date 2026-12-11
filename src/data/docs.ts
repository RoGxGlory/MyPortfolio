import type { ProjectDoc, ProjectDocGroup, ProjectDocMeta } from "@/types/project";

type DocModule = { default: ProjectDoc };

/**
 * Documentation pages are generated as one JSON file per page and loaded lazily,
 * so a project with 60 docs does not inflate the main bundle.
 */
const docModules = import.meta.glob<DocModule>(
  "../generated/projects/*/docs/*.json"
);

const docKeys = Object.keys(docModules).filter(
  (key) => !key.endsWith("/docs/index.json")
);

const docKeyByPath = new Map<string, string>(
  docKeys.map((key) => {
    const match = key.match(/projects\/([^/]+)\/docs\/([^/]+)\.json$/);
    return [`${match?.[1]}/${match?.[2]}`, key];
  })
);

export async function loadProjectDoc(
  projectId: string,
  slug: string
): Promise<ProjectDoc | null> {
  const key = docKeyByPath.get(`${projectId}/${slug}`);
  if (!key) return null;
  const module = await docModules[key]();
  return module.default;
}

/** Group docs while preserving the order declared in the project's sync config. */
export function groupDocs(docs: ProjectDocMeta[] = []): ProjectDocGroup[] {
  const groups = new Map<string, ProjectDocMeta[]>();
  for (const doc of docs) {
    const list = groups.get(doc.group) ?? [];
    list.push(doc);
    groups.set(doc.group, list);
  }
  return Array.from(groups, ([name, items]) => ({ name, docs: items }));
}
