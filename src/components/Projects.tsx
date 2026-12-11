import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, ArrowRight, BookOpen, GitCommit } from "lucide-react";
import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";
import { projectsFor } from "@/data/projects";
import SpellboundFeature from "@/components/SpellboundFeature";
import { ProjectStatusBadge } from "@/components/ProjectStatusBadge";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { Project } from "@/types/project";

const shortDate = (value: string | undefined, lang: "en" | "fr") => {
  if (!value) return null;
  const date = new Date(`${value.slice(0, 10)}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

function ProjectCardActivity({ project }: { project: Project }) {
  const { lang, t } = useLanguage();
  const milestone = project.progress?.roadmap?.milestones.find(
    (item) => item.status === "in-progress"
  );
  const sprint = project.progress?.sprint;
  const lastCommit = shortDate(project.progress?.activity.lastCommit?.date, lang);

  if (!milestone && !sprint && !lastCommit) return null;

  return (
    <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] text-muted-foreground">
      {milestone && (
        <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-medium text-amber-300">
          {milestone.id} · {milestone.name}
        </span>
      )}
      {sprint && (
        <span className="inline-flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          {sprint.id} · {t("projects.cards", { done: sprint.done, total: sprint.total })}
        </span>
      )}
      {lastCommit && (
        <span className="inline-flex items-center gap-1">
          <GitCommit className="h-3 w-3" /> {lastCommit}
        </span>
      )}
    </div>
  );
}

const Projects = () => {
  const { lang, t, localizePath } = useLanguage();
  const projects = projectsFor(lang);
  const featured = projects.filter((project) => project.featured);
  const others = projects.filter((project) => !project.featured);

  return (
    <section id="projects" className="relative py-24">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center animate-fade-in">
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            {t("projects.title1")}{" "}
            <span className="text-gradient">{t("projects.title2")}</span>
          </h2>
          <p className="text-lg text-muted-foreground">{t("projects.subtitle")}</p>
        </div>

        {/* Featured projects */}
        {featured.map((project) =>
          project.id === "spellbound-survival" ? (
            <SpellboundFeature key={project.id} project={project} />
          ) : (
            <div key={project.id} className="mx-auto mb-12 max-w-6xl">
              <Card className="glass-card group relative overflow-hidden border-primary/30 transition-all duration-500 hover:border-primary/60">
                <div className="absolute right-4 top-4 z-10">
                  <ProjectStatusBadge status={project.status} label={project.statusLabel} />
                </div>
                <div className="grid md:grid-cols-2">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} — project cover`}
                      className="h-full min-h-[280px] w-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
                    />
                  ) : (
                    <div
                      className={`h-full min-h-[280px] bg-gradient-to-br ${project.gradient} opacity-80 transition-opacity group-hover:opacity-100`}
                    />
                  )}
                  <CardContent className="flex flex-col justify-center p-8">
                    <h3 className="mb-4 text-3xl font-bold md:text-4xl">{project.title}</h3>
                    <p className="mb-5 text-lg leading-relaxed text-muted-foreground">{project.description}</p>
                    <div className="mb-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <ProjectCardActivity project={project} />
                    <div className="flex flex-wrap gap-3">
                      {project.demo && (
                        <Button size="default" variant="default" className="gap-2" asChild>
                          <a href={project.demo} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-4 w-4" />
                            {t("projects.playNow")}
                          </a>
                        </Button>
                      )}
                      <Button size="default" variant="outline" className="gap-2" asChild>
                        <Link to={localizePath(`/project/${project.id}`)}>
                          <ArrowRight className="h-4 w-4" />
                          {t("projects.viewDetails")}
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </div>
              </Card>
            </div>
          )
        )}

        {/* Other projects */}
        <h3 className="mb-8 mt-16 text-center text-2xl font-bold">{t("projects.otherTitle")}</h3>
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
          {others.map((project, index) => (
            <Card
              key={project.title}
              className="glass-card group overflow-hidden border-border transition-all duration-300 hover:scale-105"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {project.image ? (
                <img
                  src={project.image}
                  alt={`${project.title} — project cover`}
                  className="h-48 w-full object-cover opacity-80 transition-opacity group-hover:opacity-100"
                />
              ) : (
                <div
                  className={`h-48 bg-gradient-to-br ${project.gradient} opacity-80 transition-opacity group-hover:opacity-100`}
                />
              )}
              <CardContent className="p-6">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <h3 className="text-2xl font-bold">{project.title}</h3>
                  <ProjectStatusBadge
                    status={project.status}
                    label={project.statusLabel}
                    className="shrink-0"
                  />
                </div>
                <p className="mb-4 text-muted-foreground">{project.description}</p>
                <div className="mb-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-primary/10 px-3 py-1 text-xs text-primary">
                      {tag}
                    </span>
                  ))}
                </div>
                {project.detailLevel !== "compact" && project.docs && project.docs.length > 0 && (
                  <p className="mb-4 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <BookOpen className="h-3.5 w-3.5 text-primary" />
                    {t("projects.docsPublished", { count: project.docs.length })}
                  </p>
                )}
                <ProjectCardActivity project={project} />
                <div className="flex flex-wrap gap-3">
                  <Button size="sm" variant="default" className="gap-2" asChild>
                    <Link to={localizePath(`/project/${project.id}`)}>
                      <ArrowRight className="h-4 w-4" />
                      {t("projects.viewDetails")}
                    </Link>
                  </Button>
                  {project.website && (
                    <Button size="sm" variant="outline" className="gap-2" asChild>
                      <a href={project.website} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4" />
                        {t("projects.website")}
                      </a>
                    </Button>
                  )}
                  {project.github && (
                    <Button size="sm" variant="outline" className="gap-2" asChild>
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Icon icon="mdi:github" className="h-4 w-4" />
                        {t("projects.code")}
                      </a>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
