import type { SyntheticEvent } from "react";
import { ExternalLink, ListMusic, Play, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage, formatDate } from "@/i18n/LanguageProvider";
import {
  MUSIC_ARTIST,
  localized,
  musicEmbedUrl,
  musicThumbnail,
  musicWatchUrl,
  type MusicTrack,
} from "@/data/music";
import { cn } from "@/lib/utils";
import MusicEqualizer from "@/components/MusicEqualizer";

interface MusicPlayerProps {
  tracks: MusicTrack[];
  currentId: string;
  isPlaying: boolean;
  onPlay: () => void;
  onSelect: (id: string) => void;
}

const MusicPlayer = ({
  tracks,
  currentId,
  isPlaying,
  onPlay,
  onSelect,
}: MusicPlayerProps) => {
  const { lang, t } = useLanguage();
  const current = tracks.find((track) => track.id === currentId) ?? tracks[0];

  if (!current) return null;

  const handleThumbError = (event: SyntheticEvent<HTMLImageElement>) => {
    const image = event.currentTarget;
    if (!image.src.includes("hqdefault")) {
      image.src = musicThumbnail(current.id, "hqdefault");
    }
  };

  return (
    <div className="glass-card glow-rog overflow-hidden rounded-3xl">
      <div className="grid gap-0 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,0.9fr)]">
        <div className="p-4 md:p-6">
          <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-black">
            {isPlaying ? (
              <iframe
                key={current.id}
                src={musicEmbedUrl(current.id)}
                title={`${current.title} — ${MUSIC_ARTIST.name}`}
                className="h-full w-full"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                onClick={onPlay}
                aria-label={t("music.player.playTrack", { title: current.title })}
                className="group relative block h-full w-full text-left"
              >
                <img
                  src={musicThumbnail(current.id)}
                  alt={`${current.title} — ${MUSIC_ARTIST.name}`}
                  onError={handleThumbError}
                  className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-[1.02] group-hover:opacity-100"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/25" />
                <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/55 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur">
                  <MusicEqualizer active={false} className="text-teal-300" />
                  {t("music.player.featured")}
                </span>
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="gradient-rog flex h-16 w-16 items-center justify-center rounded-full text-white shadow-2xl transition-transform duration-300 group-hover:scale-110 md:h-20 md:w-20">
                    <Play className="ml-1 h-7 w-7 fill-current md:h-9 md:w-9" />
                  </span>
                </span>
                <span className="absolute bottom-4 left-4 right-4">
                  <span className="block text-2xl font-bold text-white md:text-3xl">
                    {current.title}
                  </span>
                  <span className="mt-1 block text-xs text-white/70">
                    {MUSIC_ARTIST.name} · {formatDate(current.releaseDate, lang)} ·{" "}
                    {current.duration}
                  </span>
                </span>
              </button>
            )}
          </div>

          <div className="mt-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-teal-300">
                  <MusicEqualizer active={isPlaying} className="text-teal-300" />
                  {isPlaying ? t("music.player.nowPlaying") : t("music.player.featured")}
                </p>
                <h3 className="mt-2 text-2xl font-bold md:text-3xl">{current.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {formatDate(current.releaseDate, lang)} · {current.duration} ·{" "}
                  {t("music.player.youtubeHint")}
                </p>
              </div>
              <Button size="sm" variant="outline" className="gap-2" asChild>
                <a
                  href={musicWatchUrl(current.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Youtube className="h-4 w-4" />
                  {t("music.player.watch")}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </Button>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {current.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-teal-400/20 bg-teal-400/10 px-2.5 py-1 text-[11px] font-medium text-teal-200"
                >
                  {tag}
                </span>
              ))}
            </div>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {localized(current.description, lang)}
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 p-4 md:p-6 lg:border-l lg:border-t-0">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-foreground">
              <ListMusic className="h-4 w-4 text-teal-300" />
              {t("music.player.tracklist")}
            </h3>
            <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-muted-foreground">
              {t("music.player.trackCount", { count: tracks.length })}
            </span>
          </div>

          <div className="grid gap-1.5">
            {tracks.map((track, index) => {
              const active = track.id === current.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => onSelect(track.id)}
                  className={cn(
                    "group flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors",
                    active
                      ? "border-teal-400/35 bg-gradient-to-r from-teal-500/15 via-transparent to-rose-500/15"
                      : "border-transparent hover:border-white/10 hover:bg-white/[0.04]"
                  )}
                >
                  <span className="w-5 text-[11px] tabular-nums text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className={cn(
                        "block truncate text-sm font-semibold",
                        active ? "text-foreground" : "text-foreground/90"
                      )}
                    >
                      {track.title}
                    </span>
                    <span className="mt-0.5 block truncate text-[11px] text-muted-foreground">
                      {track.tags.slice(0, 2).join(" · ")}
                    </span>
                  </span>
                  <span className="text-[11px] tabular-nums text-muted-foreground">
                    {track.duration}
                  </span>
                  {active && isPlaying ? (
                    <MusicEqualizer className="text-teal-300" />
                  ) : (
                    <Play className="h-3.5 w-3.5 text-muted-foreground opacity-0 transition group-hover:opacity-100" />
                  )}
                </button>
              );
            })}
          </div>

          <a
            href={MUSIC_ARTIST.playlistUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-teal-300 transition-colors hover:text-teal-200"
          >
            <Youtube className="h-4 w-4" />
            {t("music.player.openPlaylist")}
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;
