import type { ProjectStatus } from "@/types/project";
import { cn } from "@/lib/utils";

const TONES: Record<ProjectStatus, string> = {
  live: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
  alpha: "border-amber-500/40 bg-amber-500/10 text-amber-300",
  "in-development": "border-sky-500/40 bg-sky-500/10 text-sky-300",
  prototype: "border-violet-500/40 bg-violet-500/10 text-violet-300",
  archived: "border-border bg-muted/50 text-muted-foreground",
};

const LABELS: Record<ProjectStatus, string> = {
  live: "Live",
  alpha: "Alpha",
  "in-development": "In development",
  prototype: "Prototype",
  archived: "Archived",
};

const DOTS: Record<ProjectStatus, string> = {
  live: "bg-emerald-400",
  alpha: "bg-amber-400",
  "in-development": "bg-sky-400",
  prototype: "bg-violet-400",
  archived: "bg-muted-foreground",
};

interface ProjectStatusBadgeProps {
  status?: ProjectStatus;
  label?: string;
  className?: string;
}

export function ProjectStatusBadge({ status, label, className }: ProjectStatusBadgeProps) {
  if (!status && !label) return null;
  const tone = status ? TONES[status] : TONES.alpha;
  const dot = status ? DOTS[status] : DOTS.alpha;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]",
        tone,
        className
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", dot)} aria-hidden="true" />
      {label ?? (status ? LABELS[status] : "Project")}
    </span>
  );
}
