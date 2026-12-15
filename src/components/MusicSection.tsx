import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink, Music, Play, Youtube } from "lucide-react";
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
import MusicEqualizer from "@/components/MusicEqualizer";

const MusicSection = () => {
  const { lang, t, localizePath } = useLanguage();
  const featured = featuredTrack();
  const selected = MUSIC_TRACKS.slice(0, 4);
  const upcoming = STREAMING_PLATFORMS.filter((platform) => platform.status === "soon");

  if (!featured) return null;

  return (
    <section id="music" className="relative overflow-hidden py-24">
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-rose-500/10 blur-3xl" />

      <div className="container relative mx-auto px-6">
        <div className="mb-14 text-center animate-fade-in">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-400/20 bg-teal-400/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-teal-200">
            <Music className="h-3.5 w-3.5" />
            {t("music.beyond")}
          </p>
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            {t("music.section.title1")}{" "}
            <span className="text-gradient-rog">{t("music.section.title2")}</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            {t("music.section.subtitle")}
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="glass-card glow-rog group overflow-hidden rounded-3xl">
            <div className="relative aspect-video overflow-hidden">
              <img
                src={musicThumbnail(featured.id)}
                alt={`${featured.title} — ${MUSIC_ARTIST.name}`}
                className="h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-[1.03] group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/10" />
              <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/55 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur">
                {t("music.section.latest")}
              </span>
              <a
                href={musicWatchUrl(featured.id)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t("music.section.watch")} — ${featured.title}`}
                className="absolute inset-0 flex items-center justify-center"
              >
                <span className="gradient-rog flex h-16 w-16 items-center justify-center rounded-full text-white shadow-2xl transition-transform duration-300 group-hover:scale-110 md:h-20 md:w-20">
                  <Play className="ml-1 h-7 w-7 fill-current md:h-9 md:w-9" />
                </span>
              </a>
              <div className="pointer-events-none absolute bottom-0 left-0 right-0 p-5 md:p-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-teal-200/90">
                  {MUSIC_ARTIST.name} · {formatDate(featured.releaseDate, lang)} ·{" "}
                  {featured.duration}
                </p>
                <h3 className="mt-1 text-3xl font-bold text-white md:text-4xl">
                  {featured.title}
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/75">
                  {localized(featured.description, lang)}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 p-5 md:p-6">
              <div className="flex flex-wrap gap-2">
                {featured.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-teal-400/20 bg-teal-400/10 px-2.5 py-1 text-[11px] font-medium text-teal-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <Button size="sm" variant="outline" className="gap-2" asChild>
                  <a
                    href={musicWatchUrl(featured.id)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Youtube className="h-4 w-4" />
                    {t("music.section.watch")}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </Button>
                <Button size="sm" className="gap-2" asChild>
                  <Link to={localizePath("/music")}>
                    {t("music.section.explore")}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="glass-card rounded-3xl p-6 md:p-7">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-teal-300">
                  {t("music.beyond")}
                </p>
                <MusicEqualizer className="text-teal-300" />
              </div>
              <h3 className="mt-3 text-2xl font-bold">
                {MUSIC_ARTIST.name}{" "}
                <span className="text-base font-medium text-muted-foreground">
                  / {MUSIC_ARTIST.realName}
                </span>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {localized(MUSIC_ARTIST.bio, lang)}
              </p>
              <p className="mt-3 text-xs text-muted-foreground">
                {localized(MUSIC_ARTIST.origin, lang)} · {localized(MUSIC_ARTIST.roles, lang)}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {MUSIC_GENRES.map((genre) => (
                  <span
                    key={genre}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-muted-foreground"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            </div>

            <div className="glass-card flex-1 rounded-3xl p-6 md:p-7">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-foreground">
                  {t("music.section.selected")}
                </h3>
                <Link
                  to={localizePath("/music")}
                  className="text-xs font-medium text-teal-300 transition-colors hover:text-teal-200"
                >
                  {t("music.section.allTracks", { count: MUSIC_TRACKS.length })}
                </Link>
              </div>
              <div className="mt-4 grid gap-1.5">
                {selected.map((track, index) => (
                  <div
                    key={track.id}
                    className="flex items-center gap-3 rounded-xl border border-transparent px-2 py-2 transition-colors hover:border-white/10 hover:bg-white/[0.04]"
                  >
                    <span className="w-5 text-[11px] tabular-nums text-muted-foreground">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {track.title}
                      </p>
                      <p className="truncate text-[11px] text-muted-foreground">
                        {track.tags.slice(0, 2).join(" · ")}
                      </p>
                    </div>
                    <span className="text-[11px] tabular-nums text-muted-foreground">
                      {track.duration}
                    </span>
                    <a
                      href={musicWatchUrl(track.id)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t("music.section.watch")} — ${track.title}`}
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 text-muted-foreground transition-colors hover:border-teal-400/40 hover:text-teal-300"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                    </a>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/10 pt-4 text-[11px] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5 text-teal-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
                  {t("music.section.platformsNote")}
                </span>
                {upcoming.slice(0, 3).map((platform) => (
                  <span
                    key={platform.id}
                    className="rounded-full border border-white/10 px-2 py-0.5"
                  >
                    {platform.name} · {t("music.platforms.soon")}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
          <span>
            <strong className="text-foreground">{MUSIC_TRACKS.length}</strong>{" "}
            {t("music.section.statTracks")}
          </span>
          <span className="hidden h-4 w-px bg-white/10 sm:block" />
          <span>{t("music.section.statPlaylist")}</span>
          <span className="hidden h-4 w-px bg-white/10 sm:block" />
          <span>{t("music.section.statIndependent")}</span>
          <span className="hidden h-4 w-px bg-white/10 sm:block" />
          <Link
            to={localizePath("/music")}
            className="inline-flex items-center gap-1.5 font-medium text-teal-300 transition-colors hover:text-teal-200"
          >
            {t("music.section.open")}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default MusicSection;
