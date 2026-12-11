export type ProjectStatus =
  | "live"
  | "alpha"
  | "in-development"
  | "prototype"
  | "archived";

export type ProjectDetailLevel = "full" | "medium" | "compact";

export interface ProjectTranslation {
  title?: string;
  subtitle?: string;
  description?: string;
  fullDescription?: string;
  detailedFeatures?: string[];
  technicalChallenges?: string;
  myRole?: string;
  statusLabel?: string;
  browserNote?: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectMilestone {
  id: string;
  name: string;
  target?: string;
  confidence?: string;
  status: "done" | "in-progress" | "not-started" | "unknown";
  statusLabel?: string;
}

export interface ProjectSprintCard {
  id?: string;
  text: string;
}

export interface ProjectSprintColumn {
  name: string;
  cards: ProjectSprintCard[];
}

export interface ProjectSprint {
  id: string;
  dates?: string;
  goal?: string;
  load?: string;
  wip?: string;
  nextAction?: string;
  exitCriteria?: string;
  columns: ProjectSprintColumn[];
  done: number;
  total: number;
}

export interface ProjectCommit {
  hash: string;
  date: string;
  message: string;
  url?: string;
}

export interface ProjectRelease {
  tag: string;
  name: string;
  publishedAt: string;
  url?: string;
}

export interface ProjectLanguage {
  name: string;
  percent: number;
}

export interface ProjectActivity {
  lastCommit?: ProjectCommit;
  commits: ProjectCommit[];
  commitsLast30Days?: number;
  releases: ProjectRelease[];
  stars?: number;
  forks?: number;
  openIssues?: number;
  pushedAt?: string;
  languages?: ProjectLanguage[];
  branch?: string;
}

export interface RoadmapProgress {
  title?: string;
  lastUpdated?: string;
  metrics: ProjectMetric[];
  milestones: ProjectMilestone[];
}

export interface ProjectProgress {
  syncedAt: string;
  source: string;
  branch?: string;
  roadmap?: RoadmapProgress;
  sprint?: ProjectSprint;
  activity: ProjectActivity;
}

/** A documentation page that belongs to a project and can be rendered on the site. */
export interface ProjectDocMeta {
  slug: string;
  title: string;
  group: string;
  sourcePath: string;
  updatedAt?: string;
  contentHash?: string;
}

export interface ProjectDoc extends ProjectDocMeta {
  html: string;
  headings?: { id: string; text: string; level: number }[];
}

export interface ProjectDocGroup {
  name: string;
  docs: ProjectDocMeta[];
}

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  fullDescription: string;
  detailedFeatures: string[];
  technicalChallenges: string;
  myRole: string;
  tags: string[];
  image?: string;
  video?: string;
  videoType?: "youtube" | "local" | "vimeo";
  gradient: string;
  github?: string;
  demo?: string;
  website?: string;
  gallery?: string[];
  featured?: boolean;
  itchioUrl?: string;
  browserNote?: string;
  download?: {
    url: string;
    label: string;
    platform: string;
    version: string;
    fileSize: string;
    installedSize: string;
    storageRequired: string;
    developer: string;
    playStoreUrl?: string;
    steamUrl?: string;
  };

  // Presentation + sync metadata.
  status?: ProjectStatus;
  statusLabel?: string;
  detailLevel?: ProjectDetailLevel;
  order?: number;
  repo?: string;
  syncedAt?: string;
  progress?: ProjectProgress;
  docs?: ProjectDocMeta[];
  translations?: Partial<Record<"fr", ProjectTranslation>>;
}
