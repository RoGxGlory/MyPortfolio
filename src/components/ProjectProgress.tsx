import { useMemo } from "react";
import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  Circle,
  CircleDot,
  GitBranch,
  GitCommit,
  GitFork,
  Package,
  Star,
  Timer,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ProjectStatusBadge } from "@/components/ProjectStatusBadge";
import type {
  Project,
  ProjectMetric,
  ProjectMilestone,
  ProjectSprint,
  ProjectSprintColumn,
} from "@/types/project";
import { cn } from "@/lib/utils";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function formatDate(value?: string): string | null {
  if (!value) return null;
  const date = new Date(`${value.slice(0, 10)}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return `${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

function timeAgo(value?: string): string | null {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  const seconds = Math.round((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} h ago`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days} day${days === 1 ? "" : "s"} ago`;
  const months = Math.round(days / 30);
  if (months < 12) return `${months} month${months === 1 ? "" : "s"} ago`;
  const years = Math.round(months / 12);
  return `${years} year${years === 1 ? "" : "s"} ago`;
}

const milestoneTone: Record<ProjectMilestone["status"], string> = {
  done: "border-emerald-500/30 bg-emerald-500/5",
  "in-progress": "border-amber-500/40 bg-amber-500/10",
  "not-started": "border-border bg-muted/20",
  unknown: "border-border bg-muted/20",
};

const milestoneBadge: Record<ProjectMilestone["status"], string> = {
  done: "text-emerald-300",
  "in-progress": "text-amber-300",
  "not-started": "text-muted-foreground",
  unknown: "text-muted-foreground",
};

const columnTone: Record<string, string> = {
  backlog: "border-zinc-500/40",
  ready: "border-sky-500/40",
  "in progress": "border-amber-500/50",
  verify: "border-violet-500/40",
  done: "border-emerald-500/50",
};

function columnAccent(name: string): string {
  return columnTone[name.toLowerCase()] ?? "border-border";
}

function SprintColumn({ column }: { column: ProjectSprintColumn }) {
  return (
    <div className="min-w-0">
      <div className="mb-2 flex items-center justify-between gap-2 border-b border-border/70 pb-2">
        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          {column.name}
        </span>
        <span className="text-[10px] tabular-nums text-muted-foreground">{column.cards.length}</span>
      </div>
      <div className="space-y-2">
        {column.cards.map((card, index) => {
          const text = card.id
            ? card.text.replace(card.id, "").replace(/^[\s—:-]+/, "")
            : card.text;
          return (
            <div
              key={`${card.id ?? column.name}-${index}`}
              className={cn(
                "rounded-md border border-border/70 border-l-2 bg-background/60 p-2.5",
                columnAccent(column.name)
              )}
              title={card.text}
            >
              <div className="mb-1 flex flex-wrap items-center gap-1.5">
                {card.id && (
                  <span className="rounded bg-primary/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-primary">
                    {card.id}
                  </span>
                )}
                {/^done$/i.test(column.name) && (
                  <CheckCircle2 className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                )}
              </div>
              <p className="line-clamp-3 text-[11px] leading-snug text-muted-foreground">{text}</p>
            </div>
          );
        })}
        {column.cards.length === 0 && (
          <p className="rounded-md border border-dashed border-border/60 p-2 text-[10px] text-muted-foreground/70">
            Empty
          </p>
        )}
      </div>
    </div>
  );
}

function SprintBoard({ sprint }: { sprint: ProjectSprint }) {
  const percent = sprint.total ? Math.round((sprint.done / sprint.total) * 100) : 0;

  return (
    <div className="mt-8 overflow-hidden rounded-xl border border-primary/20 bg-primary/[0.04]">
      <div className="border-b border-primary/20 p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-primary/15 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                Current sprint · {sprint.id}
              </span>
              {sprint.dates && (
                <span className="text-xs text-muted-foreground">{sprint.dates}</span>
              )}
            </div>
            {sprint.goal && (
              <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Goal: </span>
                {sprint.goal.replace(/`/g, "")}
              </p>
            )}
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold tabular-nums">
              {sprint.done}
              <span className="text-sm font-normal text-muted-foreground">/{sprint.total}</span>
            </p>
            <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              cards done
            </p>
          </div>
        </div>

        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all"
            style={{ width: `${percent}%` }}
          />
        </div>

        {(sprint.load || sprint.wip) && (
          <div className="mt-3 flex flex-wrap gap-4 text-[11px] text-muted-foreground">
            {sprint.load && (
              <span>
                <span className="font-semibold text-foreground">Load:</span> {sprint.load}
              </span>
            )}
            {sprint.wip && (
              <span>
                <span className="font-semibold text-foreground">WIP limit:</span> {sprint.wip}
              </span>
            )}
          </div>
        )}
      </div>

      {sprint.columns.length > 0 && (
        <div className="grid gap-4 p-5 sm:grid-cols-2 xl:grid-cols-5">
          {sprint.columns.map((column) => (
            <SprintColumn key={column.name} column={column} />
          ))}
        </div>
      )}

      {(sprint.nextAction || sprint.exitCriteria) && (
        <div className="grid gap-3 border-t border-primary/20 p-5 md:grid-cols-2">
          {sprint.nextAction && (
            <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-3">
              <p className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-300">
                <CircleDot className="h-3 w-3" /> Next action
              </p>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {sprint.nextAction.replace(/`/g, "")}
              </p>
            </div>
          )}
          {sprint.exitCriteria && (
            <div className="rounded-lg border border-border bg-background/50 p-3">
              <p className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                <CheckCircle2 className="h-3 w-3" /> Sprint exit
              </p>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {sprint.exitCriteria.replace(/`/g, "")}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function fallbackMetrics(project: Project): ProjectMetric[] {
  const progress = project.progress;
  if (!progress) return [];
  const { activity } = progress;
  const metrics: ProjectMetric[] = [];

  const release = activity.releases[0];
  if (release) metrics.push({ label: "Latest release", value: release.tag });
  if (activity.languages?.[0]) {
    metrics.push({ label: "Primary language", value: activity.languages[0].name });
  }
  if (typeof activity.stars === "number") {
    metrics.push({ label: "GitHub stars", value: String(activity.stars) });
  }
  if (typeof activity.openIssues === "number") {
    metrics.push({ label: "Open issues", value: String(activity.openIssues) });
  }
  return metrics;
}

/**
 * Live development dashboard for a project: roadmap milestones, current sprint,
 * recent commits and releases. Everything renders from generated sync data, so
 * the page stays current without hand-editing project content.
 */
export default function ProjectProgress({ project }: { project: Project }) {
  const progress = project.progress;
  const roadmap = progress?.roadmap;
  const sprint = progress?.sprint;
  const activity = progress?.activity;

  const hasProgress = useMemo(() => {
    if (!progress) return false;
    return Boolean(
      roadmap?.milestones.length ||
        sprint ||
        activity?.commits.length ||
        activity?.releases.length ||
        activity?.stars !== undefined
    );
  }, [progress, roadmap, sprint, activity]);

  if (!progress || !hasProgress || !activity) return null;

  const metrics = roadmap?.metrics.length ? roadmap.metrics : fallbackMetrics(project);
  const stage = roadmap?.metrics.find((metric) => /product stage/i.test(metric.label))?.value;
  const commits = activity.commits.slice(0, 6);
  const releases = activity.releases.slice(0, 4);
  const synced = timeAgo(progress.syncedAt);
  const pushed = formatDate(activity.pushedAt);

  return (
    <Card className="glass-card border-border overflow-hidden">
      <CardContent className="p-6 md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-primary">
              Development status
            </p>
            <h2 className="mt-1 text-3xl font-bold">Project dashboard</h2>
            {stage && <p className="mt-1 text-sm text-muted-foreground">{stage}</p>}
          </div>
          <div className="flex flex-col items-end gap-2">
            <ProjectStatusBadge status={project.status} label={project.statusLabel} />
            {synced && (
              <span className="inline-flex items-center gap-1.5 text-[10px] text-muted-foreground">
                <Activity className="h-3 w-3" /> Synced {synced}
              </span>
            )}
          </div>
        </div>

        {metrics.length > 0 && (
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {metrics.slice(0, 6).map((metric) => (
              <div
                key={metric.label}
                className="rounded-lg border border-border/80 bg-background/40 p-3"
              >
                <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                  {metric.label}
                </p>
                <p className="mt-1 text-sm font-medium leading-snug text-foreground">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>
        )}

        {roadmap?.milestones.length ? (
          <div className="mt-8">
            <div className="mb-3 flex items-end justify-between gap-3">
              <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Milestones
              </h3>
              {roadmap.lastUpdated && (
                <span className="text-[10px] text-muted-foreground">
                  Roadmap updated {formatDate(roadmap.lastUpdated)}
                </span>
              )}
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {roadmap.milestones.map((milestone) => (
                <div
                  key={milestone.id}
                  className={cn(
                    "rounded-lg border p-3 transition-colors",
                    milestoneTone[milestone.status]
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                      {milestone.id}
                    </span>
                    <span
                      className={cn(
                        "flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.1em]",
                        milestoneBadge[milestone.status]
                      )}
                    >
                      {milestone.status === "done" ? (
                        <CheckCircle2 className="h-3 w-3" />
                      ) : milestone.status === "in-progress" ? (
                        <Timer className="h-3 w-3" />
                      ) : (
                        <Circle className="h-3 w-3" />
                      )}
                      {milestone.statusLabel ?? milestone.status.replace("-", " ")}
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-semibold leading-snug">{milestone.name}</p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    {[milestone.target, milestone.confidence && `${milestone.confidence} confidence`]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {sprint && <SprintBoard sprint={sprint} />}

        {(commits.length > 0 || releases.length > 0 || activity.languages?.length) && (
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {commits.length > 0 && (
              <div className="rounded-xl border border-border bg-background/40 p-4">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <h3 className="flex items-center gap-2 text-sm font-semibold">
                    <GitCommit className="h-4 w-4 text-primary" /> Recent activity
                  </h3>
                  {activity.branch && (
                    <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                      <GitBranch className="h-3 w-3" /> {activity.branch}
                    </span>
                  )}
                </div>
                <ul className="space-y-2.5">
                  {commits.map((commit) => (
                    <li key={`${commit.hash}-${commit.date}`} className="flex gap-3">
                      <span className="mt-1 shrink-0 font-mono text-[10px] text-primary">
                        {commit.hash}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs text-foreground" title={commit.message}>
                          {commit.message}
                        </p>
                        <p className="text-[10px] text-muted-foreground">{formatDate(commit.date)}</p>
                      </div>
                      {commit.url && (
                        <a
                          href={commit.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-0.5 text-muted-foreground transition-colors hover:text-primary"
                          aria-label={`Open commit ${commit.hash}`}
                        >
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {(releases.length > 0 || activity.languages?.length) && (
              <div className="rounded-xl border border-border bg-background/40 p-4">
                <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
                  <Package className="h-4 w-4 text-primary" /> Releases &amp; stack
                </h3>
                {releases.length > 0 && (
                  <ul className="space-y-2">
                    {releases.map((release) => (
                      <li key={release.tag} className="flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="truncate text-xs font-medium">{release.name}</p>
                          <p className="text-[10px] text-muted-foreground">
                            {release.tag} · {formatDate(release.publishedAt)}
                          </p>
                        </div>
                        {release.url && (
                          <a
                            href={release.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-muted-foreground transition-colors hover:text-primary"
                            aria-label={`Open release ${release.tag}`}
                          >
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-border/70 pt-3 text-[11px] text-muted-foreground">
                  {typeof activity.stars === "number" && (
                    <span className="flex items-center gap-1">
                      <Star className="h-3 w-3" /> {activity.stars} stars
                    </span>
                  )}
                  {typeof activity.forks === "number" && (
                    <span className="flex items-center gap-1">
                      <GitFork className="h-3 w-3" /> {activity.forks} forks
                    </span>
                  )}
                  {typeof activity.openIssues === "number" && (
                    <span className="flex items-center gap-1">
                      <CircleDot className="h-3 w-3" /> {activity.openIssues} open issues
                    </span>
                  )}
                  {typeof activity.commitsLast30Days === "number" && (
                    <span>{activity.commitsLast30Days} commits in the last 30 days</span>
                  )}
                </div>

                {activity.languages?.length ? (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {activity.languages.map((language) => (
                      <span
                        key={language.name}
                        className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] text-primary"
                      >
                        {language.name} {language.percent}%
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            )}
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3 text-[10px] text-muted-foreground">
          <span>
            {pushed ? `Repository last pushed ${formatDate(pushed)}` : "Repository activity"}
            {project.repo ? ` · ${project.repo}` : ""}
          </span>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-primary"
            >
              View repository <ArrowUpRight className="h-3 w-3" />
            </a>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
