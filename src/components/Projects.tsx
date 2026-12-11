import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, ArrowRight, BookOpen, GitCommit } from "lucide-react";
import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";
import { projects } from "@/data/projects";
import SpellboundFeature from "@/components/SpellboundFeature";
import { ProjectStatusBadge } from "@/components/ProjectStatusBadge";
import type { Project } from "@/types/project";

function shortDate(value?: string): string | null {
  if (!value) return null;
  const date = new Date(`${value.slice(0, 10)}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function ProjectCardActivity({ project }: { project: Project }) {
  const milestone = project.progress?.roadmap?.milestones.find(
    (item) => item.status === "in-progress"
  );
  const sprint = project.progress?.sprint;
  const lastCommit = shortDate(project.progress?.activity.lastCommit?.date);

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
          {sprint.id} · {sprint.done}/{sprint.total} cards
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
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg">My latest game development work and community initiatives</p>
        </div>

        {/* Featured Project - HAVOC */}
        {projects
          .filter((p) => p.featured)
          .map((project) =>
            project.id === "spellbound-survival" ? (
              <SpellboundFeature key={project.id} project={project} />
            ) : (
            <div key={project.id} className="max-w-6xl mx-auto mb-12">
              <Card className="glass-card border-primary/30 overflow-hidden group hover:border-primary/60 transition-all duration-500 relative">
                <div className="absolute top-4 right-4 z-10">
                  <ProjectStatusBadge status={project.status} label={project.statusLabel} />
                </div>
                <div className="grid md:grid-cols-2">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} — project cover`}
                      className="h-full min-h-[280px] w-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                    />
                  ) : (
                    <div
                      className={`h-full min-h-[280px] bg-gradient-to-br ${project.gradient} opacity-80 group-hover:opacity-100 transition-opacity`}
                    />
                  )}
                  <CardContent className="p-8 flex flex-col justify-center">
                    <h3 className="text-3xl md:text-4xl font-bold mb-4">{project.title}</h3>
                    <p className="text-muted-foreground mb-5 text-lg leading-relaxed">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium"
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
                            <ExternalLink className="w-4 h-4" />
                            Play Now — Free
                          </a>
                        </Button>
                      )}
                      <Button size="default" variant="outline" className="gap-2" asChild>
                        <Link to={`/project/${project.id}`}>
                          <ArrowRight className="w-4 h-4" />
                          View Details
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </div>
              </Card>
            </div>
            ),
          )}

        {/* Other Projects */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects
            .filter((p) => !p.featured)
            .map((project, index) => (
              <Card
                key={project.title}
                className="glass-card border-border overflow-hidden group hover:scale-105 transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.title} — project cover`}
                    className="h-48 w-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                  />
                ) : (
                  <div
                    className={`h-48 bg-gradient-to-br ${project.gradient} opacity-80 group-hover:opacity-100 transition-opacity`}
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
                  <p className="text-muted-foreground mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary">
                        {tag}
                      </span>
                    ))}
                  </div>
                  {project.docs && project.docs.length > 0 && (
                    <p className="mb-4 flex items-center gap-1.5 text-xs text-muted-foreground">
                      <BookOpen className="h-3.5 w-3.5 text-primary" />
                      {project.docs.length} documents published
                    </p>
                  )}
                  <ProjectCardActivity project={project} />
                  <div className="flex flex-wrap gap-3">
                    <Button size="sm" variant="default" className="gap-2" asChild>
                      <Link to={`/project/${project.id}`}>
                        <ArrowRight className="w-4 h-4" />
                        View Details
                      </Link>
                    </Button>
                    {project.website && (
                      <Button size="sm" variant="outline" className="gap-2" asChild>
                        <a href={project.website} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4" />
                          Website
                        </a>
                      </Button>
                    )}
                    {project.github && (
                      <Button size="sm" variant="outline" className="gap-2" asChild>
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Icon icon="mdi:github" className="w-4 h-4" />
                          Code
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
