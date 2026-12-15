import { useState, type SyntheticEvent } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Disc,
  ExternalLink,
  Flame,
  Globe,
  Headphones,
  Mail,
  Music,
  Play,
  Radio,
  Sparkles,
  Waves,
  Youtube,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import MusicPlayer from "@/components/MusicPlayer";
import MusicEqualizer from "@/components/MusicEqualizer";
import { Button } from "@/components/ui/button";
import { useLanguage, formatDate } from "@/i18n/LanguageProvider";
import {
  MUSIC_ARTIST,
  MUSIC_GENRES,
  MUSIC_TRACKS,
  STREAMING_PLATFORMS,
  featuredTrack,
  localized,
  musicThumbnail,
  musicWatchUrl,
} from "@/data/music";
import { cn } from "@/lib/utils";

const platformIcons = {
  youtube: Youtube,
  music: Music,
  disc: Disc,
  headphones: Headphones,
  radio: Radio,
  waves: Waves,
} as const;

const MusicPage = () => {
  const { lang, t, localizePath } = useLanguage();
  const featured = featuredTrack();
  const initialId = featured?.id ?? MUSIC_TRACKS[0]?.id ?? "";
  const [currentId, setCurrentId] = useState(initialId);
  const [isPlaying, setIsPlaying] = useState(false);
  const current = MUSIC_TRACKS.find((track) => track.id === currentId) ?? featured;

  const siteUrl = "https://rayanebenabdeljalil.com";
  const canonical = `${siteUrl}${localizePath("/music")}`;
  const title =
    lang === "fr"
      ? "ROG — Musique | Rayane Benabdeljalil"
      : "ROG — Music | Rayane Benabdeljalil";
  const description =
    lang === "fr"
      ? "ROG, l'alias musical de Rayane Benabdeljalil : 7 morceaux cinématiques et électroniques disponibles sur YouTube. Spotify, Apple Music, Deezer et les autres plateformes arrivent bientôt."
      : "ROG, the musical alias of Rayane Benabdeljalil: 7 cinematic and electronic tracks live on YouTube. Spotify, Apple Music, Deezer and more platforms are coming soon.";

  if (!featured || !current) return null;

  const ogImage = musicThumbnail(featured.id);

  const musicGroupLd = {
    "@context": "https://schema.org",
    "@type": "MusicGroup",
    name: MUSIC_ARTIST.name,
    alternateName: MUSIC_ARTIST.realName,
    description: localized(MUSIC_ARTIST.bio, lang),
    genre: MUSIC_GENRES,
    url: canonical,
    image: ogImage,
    sameAs: [MUSIC_ARTIST.youtubeUrl, MUSIC_ARTIST.playlistUrl],
    track: MUSIC_TRACKS.map((track) => ({
      "@type": "MusicRecording",
      name: track.title,
      duration: track.durationIso,
      datePublished: track.releaseDate,
      url: musicWatchUrl(track.id),
      byArtist: { "@type": "MusicGroup", name: MUSIC_ARTIST.name },
    })),
  };

  const pillars = [
    {
      icon: Globe,
      title: t("music.pillars.worlds.title"),
      description: t("music.pillars.worlds.desc"),
    },
    {
      icon: Sparkles,
      title: t("music.pillars.solo.title"),
      description: t("music.pillars.solo.desc"),
    },
    {
      icon: Flame,
      title: t("music.pillars.refusal.title"),
      description: t("music.pillars.refusal.desc"),
    },
  ];

  const handleSelect = (id: string) => {
    setCurrentId(id);
    setIsPlaying(true);
  };

  const playFromCard = (id: string) => {
    handleSelect(id);
    window.requestAnimationFrame(() => {
      document
        .getElementById("music-player")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const handleThumbError = (
    event: SyntheticEvent<HTMLImageElement>,
    trackId: string
  ) => {
    const image = event.currentTarget;
    if (!image.src.includes("hqdefault")) {
      image.src = musicThumbnail(trackId, "hqdefault");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <html lang={lang} />
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonical} />
        <link rel="alternate" hrefLang="en" href={`${siteUrl}/music`} />
        <link rel="alternate" hrefLang="fr" href={`${siteUrl}/fr/music`} />
        <link rel="alternate" hrefLang="x-default" href={`${siteUrl}/music`} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={ogImage} />
        <meta property="og:locale" content={lang === "fr" ? "fr_FR" : "en_US"} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={ogImage} />
        <script type="application/ld+json">{JSON.stringify(musicGroupLd)}</script>
      </Helmet>

      <Navigation />

      <main>
        <section className="relative overflow-hidden pb-16 pt-32 md:pt-40">
          <div className="music-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="pointer-events-none absolute -left-24 top-24 h-[28rem] w-[28rem] rounded-full bg-cyan-500/15 blur-3xl" />
          <div className="pointer-events-none absolute right-0 top-40 h-[26rem] w-[26rem] rounded-full bg-rose-500/15 blur-3xl" />

          <div className="container relative mx-auto px-6">
            <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full border border-teal-400/20 bg-teal-400/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-teal-200">
                  <Music className="h-3.5 w-3.5" />
                  {t("music.beyond")}
                </p>
                <h1 className="mt-5 text-6xl font-black leading-[0.9] tracking-tight md:text-8xl">
                  <span className="text-gradient-rog">{MUSIC_ARTIST.name}</span>
                </h1>
                <p className="mt-5 max-w-2xl text-2xl font-semibold leading-tight md:text-3xl">
                  {localized(MUSIC_ARTIST.tagline, lang)}
                </p>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
                  {localized(MUSIC_ARTIST.bio, lang)}
                </p>
                <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  {MUSIC_ARTIST.realName} · {localized(MUSIC_ARTIST.origin, lang)} ·{" "}
                  {localized(MUSIC_ARTIST.roles, lang)}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {MUSIC_GENRES.map((genre) => (
                    <span
                      key={genre}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-muted-foreground"
                    >
                      {genre}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Button size="lg" className="gap-2" asChild>
                    <a
                      href={MUSIC_ARTIST.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Youtube className="h-5 w-5" />
                      {t("music.hero.listen")}
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button size="lg" variant="outline" className="gap-2" asChild>
                    <a
                      href={MUSIC_ARTIST.playlistUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Music className="h-5 w-5" />
                      {t("music.hero.playlist")}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button size="lg" variant="ghost" className="gap-2" asChild>
                    <Link to={`${localizePath("/")}#contact`}>
                      {t("music.hero.work")}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>

                <div className="mt-10 grid max-w-lg grid-cols-3 gap-3">
                  <div className="glass-card rounded-2xl px-4 py-3">
                    <p className="text-2xl font-bold text-foreground">{MUSIC_TRACKS.length}</p>
                    <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                      {t("music.hero.statTracks")}
                    </p>
                  </div>
                  <div className="glass-card rounded-2xl px-4 py-3">
                    <p className="text-2xl font-bold text-foreground">1</p>
                    <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                      {t("music.hero.statPlatform")}
                    </p>
                  </div>
                  <div className="glass-card rounded-2xl px-4 py-3">
                    <p className="text-2xl font-bold text-foreground">2026</p>
                    <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                      {t("music.hero.statSince")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-xl">
                <div className="absolute -inset-8 rounded-[2.5rem] bg-gradient-to-br from-cyan-500/25 via-transparent to-rose-500/25 blur-3xl" />
                <div className="glass-card glow-rog relative overflow-hidden rounded-[2rem] p-3">
                  <div className="relative aspect-video overflow-hidden rounded-3xl">
                    <img
                      src={musicThumbnail(featured.id)}
                      alt={`${featured.title} — ${MUSIC_ARTIST.name}`}
                      onError={(event) => handleThumbError(event, featured.id)}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/10" />
                    <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/55 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur">
                      {t("music.section.latest")}
                    </span>
                    <button
                      type="button"
                      onClick={() => playFromCard(featured.id)}
                      aria-label={t("music.player.playTrack", { title: featured.title })}
                      className="group absolute inset-0 flex items-center justify-center"
                    >
                      <span className="gradient-rog flex h-16 w-16 items-center justify-center rounded-full text-white shadow-2xl transition-transform duration-300 group-hover:scale-110 md:h-20 md:w-20">
                        <Play className="ml-1 h-7 w-7 fill-current md:h-9 md:w-9" />
                      </span>
                    </button>
                    <div className="pointer-events-none absolute bottom-4 left-4 right-4">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-teal-200/90">
                        {MUSIC_ARTIST.name} · {formatDate(featured.releaseDate, lang)} ·{" "}
                        {featured.duration}
                      </p>
                      <p className="mt-1 text-2xl font-bold text-white md:text-3xl">
                        {featured.title}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-3 px-3 py-3">
                    <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                      <MusicEqualizer active={false} className="text-teal-300" />
                      {t("music.player.featured")}
                    </div>
                    <span className="text-xs text-muted-foreground">{MUSIC_ARTIST.handle}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="music-player" className="relative scroll-mt-24 py-16">
          <div className="container mx-auto px-6">
            <div className="mb-10 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-teal-300">
                {t("music.releases.eyebrow")}
              </p>
              <h2 className="mt-3 text-4xl font-bold md:text-5xl">
                {t("music.releases.title1")}{" "}
                <span className="text-gradient-rog">{t("music.releases.title2")}</span>
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
                {t("music.releases.subtitle")}
              </p>
            </div>
            <div className="mx-auto max-w-6xl">
              <MusicPlayer
                tracks={MUSIC_TRACKS}
                currentId={currentId}
                isPlaying={isPlaying}
                onPlay={() => setIsPlaying(true)}
                onSelect={handleSelect}
              />
            </div>
          </div>
        </section>

        <section className="relative py-20">
          <div className="container mx-auto px-6">
            <div className="mb-12 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-teal-300">
                {t("music.discography.eyebrow")}
              </p>
              <h2 className="mt-3 text-4xl font-bold md:text-5xl">
                {t("music.discography.title1")}{" "}
                <span className="text-gradient-rog">{t("music.discography.title2")}</span>
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
                {t("music.discography.subtitle")}
              </p>
            </div>

            <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
              {MUSIC_TRACKS.map((track) => (
                <article
                  key={track.id}
                  className={cn(
                    "glass-card group overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1",
                    currentId === track.id && "border-teal-400/30"
                  )}
                >
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={musicThumbnail(track.id)}
                      alt={`${track.title} — ${MUSIC_ARTIST.name}`}
                      loading="lazy"
                      decoding="async"
                      onError={(event) => handleThumbError(event, track.id)}
                      className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-[1.02] group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-black/10" />
                    <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/55 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/90 backdrop-blur">
                      {formatDate(track.releaseDate, lang)}
                    </span>
                    <span className="absolute bottom-4 right-4 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-[11px] text-white/85 backdrop-blur">
                      {track.duration}
                    </span>
                    <button
                      type="button"
                      onClick={() => playFromCard(track.id)}
                      aria-label={t("music.player.playTrack", { title: track.title })}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <span className="gradient-rog flex h-14 w-14 items-center justify-center rounded-full text-white shadow-2xl transition-transform duration-300 group-hover:scale-110">
                        <Play className="ml-0.5 h-6 w-6 fill-current" />
                      </span>
                    </button>
                  </div>
                  <div className="p-5 md:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-2xl font-bold">{track.title}</h3>
                      <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" />
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {track.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-teal-400/20 bg-teal-400/10 px-2.5 py-1 text-[11px] font-medium text-teal-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {localized(track.description, lang)}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <Button
                        size="sm"
                        className="gap-2"
                        onClick={() => playFromCard(track.id)}
                      >
                        <Play className="h-4 w-4 fill-current" />
                        {t("music.discography.play")}
                      </Button>
                      <Button size="sm" variant="outline" className="gap-2" asChild>
                        <a
                          href={musicWatchUrl(track.id)}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Youtube className="h-4 w-4" />
                          {t("music.discography.watch")}
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mx-auto mt-8 flex max-w-6xl flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.02] px-6 py-4">
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <Music className="h-4 w-4 text-teal-300" />
                {t("music.player.openPlaylist")}
              </p>
              <Button size="sm" variant="outline" className="gap-2" asChild>
                <a
                  href={MUSIC_ARTIST.playlistUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Youtube className="h-4 w-4" />
                  {t("music.hero.playlist")}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section className="relative py-20">
          <div className="container mx-auto px-6">
            <div className="mb-12 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-teal-300">
                {t("music.platforms.eyebrow")}
              </p>
              <h2 className="mt-3 text-4xl font-bold md:text-5xl">
                {t("music.platforms.title1")}{" "}
                <span className="text-gradient-rog">{t("music.platforms.title2")}</span>
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
                {t("music.platforms.subtitle")}
              </p>
            </div>

            <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {STREAMING_PLATFORMS.map((platform) => {
                const Icon = platformIcons[platform.icon];
                const live = platform.status === "live" && Boolean(platform.url);
                const content = (
                  <>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={cn(
                          "flex h-10 w-10 items-center justify-center rounded-xl border",
                          live
                            ? "border-teal-400/30 bg-teal-400/10 text-teal-200"
                            : "border-white/10 bg-white/[0.03] text-muted-foreground"
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em]",
                          live
                            ? "bg-teal-400/15 text-teal-200"
                            : "bg-white/[0.04] text-muted-foreground"
                        )}
                      >
                        {live ? t("music.platforms.live") : t("music.platforms.soon")}
                      </span>
                    </div>
                    <div className="mt-4">
                      <p className="text-lg font-bold">{platform.name}</p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {live
                          ? t("music.platforms.liveDesc")
                          : t("music.platforms.soonDesc")}
                      </p>
                    </div>
                  </>
                );

                return live ? (
                  <a
                    key={platform.id}
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-card group rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-teal-400/30"
                  >
                    {content}
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-teal-300">
                      {t("music.hero.listen")}
                      <ExternalLink className="h-3 w-3" />
                    </span>
                  </a>
                ) : (
                  <div
                    key={platform.id}
                    className="glass-card rounded-2xl p-5 opacity-70"
                    aria-disabled="true"
                  >
                    {content}
                  </div>
                );
              })}
            </div>

            <div className="mx-auto mt-8 flex max-w-5xl flex-col items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.02] px-6 py-5 text-center sm:flex-row sm:text-left">
              <p className="max-w-2xl text-sm text-muted-foreground">
                {t("music.platforms.note")}
              </p>
              <Button variant="outline" className="gap-2" asChild>
                <a
                  href={MUSIC_ARTIST.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Youtube className="h-4 w-4" />
                  {t("music.platforms.follow")}
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section className="relative py-20">
          <div className="container mx-auto px-6">
            <div className="mx-auto max-w-6xl">
              <div className="mb-12 text-center">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-teal-300">
                  {t("music.about.eyebrow")}
                </p>
                <h2 className="mt-3 text-4xl font-bold md:text-5xl">
                  {t("music.about.title1")}{" "}
                  <span className="text-gradient-rog">{t("music.about.title2")}</span>
                </h2>
                <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
                  {t("music.about.subtitle")}
                </p>
              </div>

              <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
                <div className="glass-card relative overflow-hidden rounded-3xl p-7 md:p-9">
                  <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-cyan-500/10 blur-2xl" />
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-teal-300">
                    {t("music.about.eyebrow")}
                  </p>
                  <p className="mt-6 text-3xl font-semibold leading-snug md:text-4xl">
                    “{localized(MUSIC_ARTIST.motto, lang)}”
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {localized(MUSIC_ARTIST.bio, lang)}
                  </p>
                  <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                    {MUSIC_ARTIST.realName} · {localized(MUSIC_ARTIST.origin, lang)}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button size="sm" variant="outline" className="gap-2" asChild>
                      <a
                        href={MUSIC_ARTIST.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Youtube className="h-4 w-4" />
                        {t("music.about.youtube")}
                      </a>
                    </Button>
                    <Button size="sm" variant="ghost" className="gap-2" asChild>
                      <Link to={`${localizePath("/")}#projects`}>
                        {t("music.about.projects")}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>

                <div className="grid gap-4">
                  {pillars.map((pillar) => (
                    <div
                      key={pillar.title}
                      className="glass-card flex gap-4 rounded-2xl p-5 md:p-6"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-teal-400/20 bg-teal-400/10 text-teal-200">
                        <pillar.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold">{pillar.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative py-20">
          <div className="container mx-auto px-6">
            <div className="glass-card glow-rog relative mx-auto max-w-5xl overflow-hidden rounded-3xl p-8 text-center md:p-12">
              <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-cyan-500/15 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-rose-500/15 blur-3xl" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-teal-300">
                {t("music.work.eyebrow")}
              </p>
              <h2 className="mt-3 text-3xl font-bold md:text-5xl">
                {t("music.work.title1")}{" "}
                <span className="text-gradient-rog">{t("music.work.title2")}</span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                {t("music.work.subtitle")}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button size="lg" className="gap-2" asChild>
                  <Link to={`${localizePath("/")}#contact`}>
                    {t("music.work.contact")}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="gap-2" asChild>
                  <a href={`mailto:${MUSIC_ARTIST.email}`}>
                    <Mail className="h-4 w-4" />
                    {t("music.work.email")}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="relative pb-24">
          <div className="container mx-auto px-6">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-teal-300">
                {t("music.cta.eyebrow")}
              </p>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                {t("music.cta.title")}
              </h2>
              <p className="mt-4 text-muted-foreground">
                {t("music.cta.subtitle")}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button size="lg" className="gap-2" asChild>
                  <a
                    href={MUSIC_ARTIST.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Youtube className="h-5 w-5" />
                    {t("music.cta.youtube")}
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="gap-2" asChild>
                  <a
                    href={MUSIC_ARTIST.playlistUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Music className="h-5 w-5" />
                    {t("music.cta.playlist")}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8 text-center text-muted-foreground">
        <p>{t("footer.copyright")}</p>
      </footer>
    </div>
  );
};

export default MusicPage;
