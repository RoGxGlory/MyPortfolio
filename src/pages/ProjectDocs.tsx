import { useEffect, useMemo, useState } from "react";
import type { MouseEvent } from "react";
import { Helmet } from "react-helmet-async";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Clock3,
  List,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ProjectStatusBadge } from "@/components/ProjectStatusBadge";
import { groupDocs, loadProjectDoc } from "@/data/docs";
import { getProject } from "@/data/projects";
import type { ProjectDoc } from "@/types/project";
import { cn } from "@/lib/utils";

function formatDate(value?: string): string | null {
  if (!value) return null;
  const date = new Date(`${value.slice(0, 10)}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const SITE_URL = "https://rayanebenabdeljalil.com";

/**
 * Markdown documentation reader. Docs are generated at sync time and loaded
 * lazily so large repositories do not bloat the main bundle.
 */
export default function ProjectDocs() {
  const { projectId, docSlug } = useParams<{ projectId: string; docSlug: string }>();
  const navigate = useNavigate();
  const project = getProject(projectId);
  const docs = useMemo(() => project?.docs ?? [], [project]);
  const groups = useMemo(() => groupDocs(docs), [docs]);
  const [search, setSearch] = useState("");
  const [doc, setDoc] = useState<ProjectDoc | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const activeSlug = docSlug ?? docs[0]?.slug;
  const activeIndex = docs.findIndex((item) => item.slug === activeSlug);
  const previousDoc = activeIndex > 0 ? docs[activeIndex - 1] : null;
  const nextDoc = activeIndex >= 0 && activeIndex < docs.length - 1 ? docs[activeIndex + 1] : null;

  useEffect(() => {
    if (project && !docSlug && docs[0]) {
      navigate(`/project/${project.id}/docs/${docs[0].slug}`, { replace: true });
    }
  }, [project, docSlug, docs, navigate]);

  useEffect(() => {
    if (!project || !activeSlug) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError(false);
    loadProjectDoc(project.id, activeSlug)
      .then((loaded) => {
        if (cancelled) return;
        setDoc(loaded);
        setLoading(false);
        if (!loaded) setError(true);
      })
      .catch(() => {
        if (cancelled) return;
        setError(true);
        setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [project, activeSlug]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [activeSlug]);

  const filteredGroups = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return groups;
    return groups
      .map((group) => ({
        ...group,
        docs: group.docs.filter(
          (item) =>
            item.title.toLowerCase().includes(query) ||
            item.sourcePath.toLowerCase().includes(query) ||
            item.group.toLowerCase().includes(query)
        ),
      }))
      .filter((group) => group.docs.length > 0);
  }, [groups, search]);

  if (!project) return <Navigate to="/404" replace />;
  if (!docs.length) return <Navigate to={`/project/${project.id}`} replace />;

  const pageTitle = doc ? `${doc.title} — ${project.title} Docs` : `${project.title} Docs`;
  const pageUrl = `${SITE_URL}/project/${project.id}/docs/${activeSlug ?? ""}`;

  const handleContentClick = (event: MouseEvent<HTMLDivElement>) => {
    const anchor = (event.target as HTMLElement).closest("a");
    if (!anchor) return;
    const href = anchor.getAttribute("href") ?? "";

    if (href.startsWith("#")) {
      event.preventDefault();
      document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    if (href.startsWith("./")) {
      const [slug] = href.slice(2).split("#");
      if (docs.some((item) => item.slug === slug)) {
        event.preventDefault();
        navigate(`/project/${project.id}/docs/${slug}`);
      }
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={doc ? `Documentation for ${project.title}: ${doc.title}` : `Documentation for ${project.title}`} />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:type" content="article" />
      </Helmet>

      <nav className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur">
        <div className="container mx-auto flex flex-wrap items-center justify-between gap-3 px-6 py-3">
          <Link to={`/project/${project.id}`}>
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to {project.title}
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <ProjectStatusBadge status={project.status} label={project.statusLabel} />
            <span className="hidden items-center gap-1 text-[10px] text-muted-foreground sm:flex">
              <BookOpen className="h-3 w-3" /> {docs.length} docs
            </span>
            {project.github && (
              <Button variant="outline" size="sm" className="gap-2" asChild>
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  Repository
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </Button>
            )}
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-8">
        <div className="grid gap-8 lg:grid-cols-[270px_minmax(0,1fr)]">
          {/* Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2">
              <div className="relative mb-4">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search docs…"
                  className="h-9 pl-9 text-xs"
                  aria-label="Search documentation"
                />
              </div>

              <nav className="space-y-5" aria-label="Project documentation">
                {filteredGroups.map((group) => (
                  <div key={group.name}>
                    <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                      {group.name}
                    </p>
                    <ul className="space-y-0.5">
                      {group.docs.map((item) => {
                        const active = item.slug === activeSlug;
                        return (
                          <li key={item.slug}>
                            <Link
                              to={`/project/${project.id}/docs/${item.slug}`}
                              aria-current={active ? "page" : undefined}
                              className={cn(
                                "block rounded-md border-l-2 px-2.5 py-1.5 text-xs leading-snug transition-colors",
                                active
                                  ? "border-primary bg-primary/10 text-primary"
                                  : "border-transparent text-muted-foreground hover:border-border hover:bg-muted/40 hover:text-foreground"
                              )}
                            >
                              {item.title}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
                {filteredGroups.length === 0 && (
                  <p className="text-xs text-muted-foreground">No document matches “{search}”.</p>
                )}
              </nav>
            </div>
          </aside>

          {/* Main */}
          <main className="min-w-0">
            {/* Mobile doc picker */}
            <div className="mb-6 lg:hidden">
              <label htmlFor="doc-select" className="mb-1 block text-xs text-muted-foreground">
                Document
              </label>
              <select
                id="doc-select"
                value={activeSlug}
                onChange={(event) =>
                  navigate(`/project/${project.id}/docs/${event.target.value}`)
                }
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                {groups.map((group) => (
                  <optgroup key={group.name} label={group.name}>
                    {group.docs.map((item) => (
                      <option key={item.slug} value={item.slug}>
                        {item.title}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_200px] xl:gap-10">
              <article className="min-w-0">
                {loading ? (
                  <div className="space-y-4">
                    <div className="h-3 w-24 animate-pulse rounded bg-muted" />
                    <div className="h-9 w-2/3 animate-pulse rounded bg-muted" />
                    <div className="h-4 w-1/3 animate-pulse rounded bg-muted" />
                    <div className="mt-8 space-y-2">
                      {Array.from({ length: 8 }).map((_, index) => (
                        <div
                          key={index}
                          className="h-3 animate-pulse rounded bg-muted"
                          style={{ width: `${65 + ((index * 7) % 30)}%` }}
                        />
                      ))}
                    </div>
                  </div>
                ) : error || !doc ? (
                  <div className="rounded-xl border border-border bg-card p-8 text-center">
                    <p className="text-lg font-semibold">Document not found</p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      This page may have been renamed in the repository. Re-run the portfolio sync
                      to refresh the documentation index.
                    </p>
                    <Button asChild className="mt-4 gap-2">
                      <Link to={`/project/${project.id}/docs/${docs[0].slug}`}>
                        Open the first document
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                ) : (
                  <>
                    <header className="mb-8 border-b border-border pb-6">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
                          {doc.group}
                        </span>
                        <span className="font-mono text-[10px] text-muted-foreground">
                          {doc.sourcePath}
                        </span>
                      </div>
                      <h1 className="mt-3 text-3xl font-bold md:text-4xl">{doc.title}</h1>
                      <div className="mt-3 flex flex-wrap items-center gap-4 text-[11px] text-muted-foreground">
                        {doc.updatedAt && (
                          <span className="flex items-center gap-1">
                            <Clock3 className="h-3 w-3" /> Updated {formatDate(doc.updatedAt)}
                          </span>
                        )}
                        <span>
                          Doc {activeIndex + 1} of {docs.length}
                        </span>
                      </div>
                    </header>

                    <div
                      className="doc-prose"
                      onClick={handleContentClick}
                      dangerouslySetInnerHTML={{ __html: doc.html }}
                    />

                    <div className="mt-12 flex flex-wrap items-stretch justify-between gap-3 border-t border-border pt-6">
                      {previousDoc ? (
                        <Link
                          to={`/project/${project.id}/docs/${previousDoc.slug}`}
                          className="group flex max-w-[48%] items-center gap-3 rounded-lg border border-border p-3 transition-colors hover:border-primary/40"
                        >
                          <ArrowLeft className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" />
                          <span className="min-w-0">
                            <span className="block text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                              Previous
                            </span>
                            <span className="block truncate text-sm">{previousDoc.title}</span>
                          </span>
                        </Link>
                      ) : (
                        <span />
                      )}
                      {nextDoc && (
                        <Link
                          to={`/project/${project.id}/docs/${nextDoc.slug}`}
                          className="group ml-auto flex max-w-[48%] items-center gap-3 rounded-lg border border-border p-3 text-right transition-colors hover:border-primary/40"
                        >
                          <span className="min-w-0">
                            <span className="block text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                              Next
                            </span>
                            <span className="block truncate text-sm">{nextDoc.title}</span>
                          </span>
                          <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" />
                        </Link>
                      )}
                    </div>
                  </>
                )}
              </article>

              {doc?.headings?.length ? (
                <aside className="hidden xl:block">
                  <div className="sticky top-24">
                    <p className="mb-3 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                      <List className="h-3 w-3" /> On this page
                    </p>
                    <ul className="space-y-1.5 border-l border-border pl-3">
                      {doc.headings.slice(0, 24).map((heading) => (
                        <li key={heading.id} className={heading.level === 3 ? "pl-3" : undefined}>
                          <a
                            href={`#${heading.id}`}
                            onClick={(event) => {
                              event.preventDefault();
                              document.getElementById(heading.id)?.scrollIntoView({
                                behavior: "smooth",
                              });
                            }}
                            className="block text-[11px] leading-snug text-muted-foreground transition-colors hover:text-primary"
                          >
                            {heading.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </aside>
              ) : null}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
