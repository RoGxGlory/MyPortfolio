import { ArrowRight, BookOpen, Clock3 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { groupDocs } from "@/data/docs";
import type { Project } from "@/types/project";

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

/** Documentation hub shown on a project detail page. */
export default function ProjectDocs({ project }: { project: Project }) {
  const docs = project.docs ?? [];
  if (!docs.length) return null;

  const groups = groupDocs(docs);

  return (
    <Card className="glass-card border-border">
      <CardContent className="p-6">
        <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="flex items-center gap-2 text-3xl font-bold">
              <BookOpen className="h-7 w-7 text-primary" />
              Documentation
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {docs.length} documents synced from the repository and rendered here.
            </p>
          </div>
          <Button asChild variant="outline" className="gap-2">
            <Link to={`/project/${project.id}/docs/${docs[0].slug}`}>
              Browse docs
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {groups.map((group) => (
            <div key={group.name} className="rounded-lg border border-border/80 bg-background/40 p-4">
              <div className="mb-3 flex items-center justify-between gap-2">
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  {group.name}
                </h3>
                <span className="text-[10px] text-muted-foreground">{group.docs.length}</span>
              </div>
              <ul className="space-y-2">
                {group.docs.slice(0, 5).map((doc) => (
                  <li key={doc.slug}>
                    <Link
                      to={`/project/${project.id}/docs/${doc.slug}`}
                      className="group flex items-start justify-between gap-3 rounded-md p-1.5 transition-colors hover:bg-primary/5"
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-sm text-foreground group-hover:text-primary">
                          {doc.title}
                        </span>
                        {doc.updatedAt && (
                          <span className="mt-0.5 flex items-center gap-1 text-[10px] text-muted-foreground">
                            <Clock3 className="h-2.5 w-2.5" />
                            {formatDate(doc.updatedAt)}
                          </span>
                        )}
                      </span>
                      <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                    </Link>
                  </li>
                ))}
              </ul>
              {group.docs.length > 5 && (
                <Link
                  to={`/project/${project.id}/docs/${group.docs[0].slug}`}
                  className="mt-2 inline-flex items-center gap-1 text-[11px] text-primary hover:underline"
                >
                  +{group.docs.length - 5} more in this group
                  <ArrowRight className="h-3 w-3" />
                </Link>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
