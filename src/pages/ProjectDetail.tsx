import { useParams, Link, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, BookOpen, ExternalLink, Gamepad2 } from "lucide-react";
import { Icon } from "@iconify/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import VideoPlayer from "@/components/VideoPlayer";
import DownloadGameCard from "@/components/DownloadGameCard";
import ProjectProgress from "@/components/ProjectProgress";
import ProjectDocs from "@/components/ProjectDocs";
import { ProjectStatusBadge } from "@/components/ProjectStatusBadge";
import LanguageToggle from "@/components/LanguageToggle";
import { getProject } from "@/data/projects";
import { useLanguage } from "@/i18n/LanguageProvider";

const ProjectDetail = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const { lang, t, localizePath } = useLanguage();
  const project = getProject(projectId, lang);

  if (!project) {
    return <Navigate to={localizePath("/404")} replace />;
  }

  const siteUrl = "https://rayanebenabdeljalil.com";
  const localizedPath = localizePath(`/project/${project.id}`);
  const pageUrl = `${siteUrl}${localizedPath}`;
  const enUrl = `${siteUrl}/project/${project.id}`;
  const frUrl = `${siteUrl}/fr/project/${project.id}`;
  const pageTitle = `${project.title} — Rayane Benabdeljalil`;
  const ogImage = project.image
    ? project.image.startsWith("http")
      ? project.image
      : `${siteUrl}${project.image.replace(import.meta.env.BASE_URL, "/").replace(/^\/?/, "/")}`
    : undefined;

  const creativeWorkLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    url: pageUrl,
    image: ogImage,
    inLanguage: lang === "fr" ? "fr-FR" : "en-US",
    author: {
      "@type": "Person",
      name: "Rayane Benabdeljalil",
      url: siteUrl,
    },
  };

  const detailLevel = project.detailLevel ?? "full";
  const showExtendedDetails = detailLevel !== "compact";

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <html lang={lang} />
        <title>{pageTitle}</title>
        <meta name="description" content={project.description} />
        <link rel="canonical" href={pageUrl} />
        <link rel="alternate" hrefLang="en" href={enUrl} />
        <link rel="alternate" hrefLang="fr" href={frUrl} />
        <link rel="alternate" hrefLang="x-default" href={enUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={project.description} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:type" content="article" />
        <meta property="og:locale" content={lang === "fr" ? "fr_FR" : "en_US"} />
        {ogImage && <meta property="og:image" content={ogImage} />}
        <script type="application/ld+json">{JSON.stringify(creativeWorkLd)}</script>
      </Helmet>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex items-center justify-between gap-3 px-6 py-4">
          <Link to={localizePath("/#projects")}>
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              {t("detail.back")}
            </Button>
          </Link>
          <LanguageToggle />
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden py-16">
          <div className="absolute inset-0 opacity-20">
            {project.image ? (
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover blur-2xl"
              />
            ) : (
              <div className={`h-full w-full bg-gradient-to-br ${project.gradient}`} />
            )}
          </div>
          <div className="container relative mx-auto px-6">
            <div className="mx-auto max-w-4xl text-center animate-fade-in">
              <div className="mb-4 flex justify-center">
                <ProjectStatusBadge status={project.status} label={project.statusLabel} />
              </div>
              <h1 className="mb-3 text-5xl font-bold md:text-6xl">{project.title}</h1>
              {project.subtitle && (
                <p className="text-sm font-medium uppercase tracking-[0.24em] text-primary">
                  {project.subtitle}
                </p>
              )}
              <p className="mb-8 mt-6 text-xl text-muted-foreground">{project.description}</p>
              <div className="mb-8 flex flex-wrap justify-center gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-primary/10 px-4 py-2 text-sm text-primary"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap justify-center gap-4">
                {project.github && (
                  <Button size="lg" variant="outline" className="gap-2" asChild>
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Icon icon="mdi:github" className="h-5 w-5" />
                      {t("detail.viewCode")}
                    </a>
                  </Button>
                )}
                {project.demo && (
                  <Button size="lg" variant="default" className="gap-2" asChild>
                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-5 w-5" />
                      {t("detail.liveDemo")}
                    </a>
                  </Button>
                )}
                {project.website && (
                  <Button size="lg" variant="outline" className="gap-2" asChild>
                    <a href={project.website} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-5 w-5" />
                      {t("detail.visitWebsite")}
                    </a>
                  </Button>
                )}
                {showExtendedDetails && project.docs && project.docs.length > 0 && (
                  <Button size="lg" variant="secondary" className="gap-2" asChild>
                    <Link to={localizePath(`/project/${project.id}/docs/${project.docs[0].slug}`)}>
                      <BookOpen className="h-5 w-5" />
                      {t("detail.documentation")}
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16">
          <div className="container mx-auto px-6">
            <div className="mx-auto max-w-5xl space-y-12">
              {/* itch.io Playable Embed */}
              {project.itchioUrl && (
                <Card className="glass-card overflow-hidden border-border">
                  <CardContent className="p-6">
                    <h2 className="mb-6 text-3xl font-bold">{t("detail.playInBrowser")}</h2>
                    <div className="relative w-full" style={{ paddingBottom: "62.5%" }}>
                      <iframe
                        className="absolute left-0 top-0 h-full w-full rounded-lg border border-border"
                        src={project.itchioUrl}
                        title={`${project.title} - ${t("detail.playInBrowser")}`}
                        allowFullScreen
                        allow="autoplay; fullscreen *; geolocation; microphone; camera; midi; monetization; xr-spatial-tracking; gamepad; gyroscope; accelerometer; xr; cross-origin-isolated; web-share"
                      />
                    </div>
                  </CardContent>
                </Card>
              )}

              {!project.itchioUrl && project.browserNote && (
                <Card className="glass-card border-border">
                  <CardContent className="p-6">
                    <h2 className="mb-4 flex items-center gap-2 text-3xl font-bold">
                      <Gamepad2 className="h-7 w-7 text-primary" />
                      {t("detail.playInBrowser")}
                    </h2>
                    <p className="text-lg leading-relaxed text-muted-foreground">{project.browserNote}</p>
                  </CardContent>
                </Card>
              )}

              {/* Video Section */}
              {project.video && (
                <Card className="glass-card overflow-hidden border-border">
                  <CardContent className="p-6">
                    <h2 className="mb-6 text-3xl font-bold">{t("detail.demoVideo")}</h2>
                    <VideoPlayer project={project} />
                  </CardContent>
                </Card>
              )}

              {/* Download Game Section */}
              {project.download && project.detailLevel !== "compact" && (
                <DownloadGameCard project={project} />
              )}

              {/* Live development dashboard */}
              {showExtendedDetails && <ProjectProgress project={project} />}

              {/* Full Description */}
              <Card className="glass-card border-border">
                <CardContent className="p-6">
                  <h2 className="mb-4 text-3xl font-bold">{t("detail.about")}</h2>
                  <p className="text-lg leading-relaxed text-muted-foreground">
                    {project.fullDescription}
                  </p>
                </CardContent>
              </Card>

              {showExtendedDetails ? (
                <>
                  {/* Features */}
                  <Card className="glass-card border-border">
                    <CardContent className="p-6">
                      <h2 className="mb-4 text-3xl font-bold">{t("detail.features")}</h2>
                      <ul className="space-y-3">
                        {project.detailedFeatures.map((feature, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <span className="mt-1 text-primary">▹</span>
                            <span className="text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  {/* Technical Challenges */}
                  <Card className="glass-card border-border">
                    <CardContent className="p-6">
                      <h2 className="mb-4 text-3xl font-bold">{t("detail.challenges")}</h2>
                      <p className="text-lg leading-relaxed text-muted-foreground">
                        {project.technicalChallenges}
                      </p>
                    </CardContent>
                  </Card>

                  {/* Documentation */}
                  <ProjectDocs project={project} />

                  {/* My Role */}
                  <Card className="glass-card border-border">
                    <CardContent className="p-6">
                      <h2 className="mb-4 text-3xl font-bold">{t("detail.role")}</h2>
                      <p className="text-lg leading-relaxed text-muted-foreground">
                        {project.myRole}
                      </p>
                    </CardContent>
                  </Card>
                </>
              ) : (
                <Card className="border-border bg-muted/20">
                  <CardContent className="p-6">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {t("detail.studentNote")}
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </section>

        {/* Back to Projects CTA */}
        <section className="border-t border-border py-16">
          <div className="container mx-auto px-6 text-center">
            <Link to={localizePath("/#projects")}>
              <Button size="lg" variant="outline" className="gap-2">
                <ArrowLeft className="h-5 w-5" />
                {t("detail.viewAll")}
              </Button>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ProjectDetail;
