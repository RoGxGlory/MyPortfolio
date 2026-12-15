import type { Lang } from "../types/career";

export interface LocalizedText {
  en: string;
  fr: string;
}

export interface MusicTrack {
  id: string;
  title: string;
  releaseDate: string;
  duration: string;
  durationIso: string;
  tags: string[];
  description: LocalizedText;
  featured?: boolean;
}

export interface StreamingPlatform {
  id: string;
  name: string;
  status: "live" | "soon";
  url?: string;
  icon: "youtube" | "music" | "disc" | "headphones" | "radio" | "waves";
}

export const MUSIC_ARTIST = {
  name: "ROG",
  realName: "Rayane Benabdeljalil",
  handle: "@BenabRayane",
  youtubeUrl: "https://www.youtube.com/@BenabRayane",
  playlistUrl:
    "https://www.youtube.com/playlist?list=PLUQzD1ow8U_yTc7GIc9jLqpVW5djGijl2",
  email: "benabdeljalilrayane1@gmail.com",
  tagline: {
    en: "Soundtracks for worlds that haven't been built yet.",
    fr: "Des bandes originales pour des mondes qui n'existent pas encore.",
  } satisfies LocalizedText,
  bio: {
    en: "Solo game developer and sonic architect crafting the soundtracks to worlds that haven't been built yet. Born in Morocco, forged in the refusal to break. My music lives in the space between the sun-scorched desert and the drowned deltas of the mind — a landscape where we do not bow.",
    fr: "Développeur de jeux solo et architecte sonore, je façonne les bandes originales de mondes qui n'existent pas encore. Né au Maroc, forgé par le refus de céder. Ma musique vit dans l'espace entre le désert brûlé par le soleil et les deltas noyés de l'esprit — un paysage où nous ne plions pas.",
  } satisfies LocalizedText,
  motto: {
    en: "We do not bow.",
    fr: "Nous ne plions pas.",
  } satisfies LocalizedText,
  origin: {
    en: "Born in Morocco. Based in Paris.",
    fr: "Né au Maroc. Basé à Paris.",
  } satisfies LocalizedText,
  roles: {
    en: "Writing · Sound design · Mix · Release",
    fr: "Écriture · Sound design · Mix · Sortie",
  } satisfies LocalizedText,
};

export const MUSIC_GENRES = [
  "Cinematic",
  "Electronic",
  "Trip-Hop",
  "Instrumental",
  "Soundtrack",
];

export const MUSIC_TRACKS: MusicTrack[] = [
  {
    id: "mTSYGN7IggI",
    title: "Undertow",
    releaseDate: "2026-05-05",
    duration: "4:50",
    durationIso: "PT4M50S",
    tags: ["Cinematic", "Dark", "Instrumental"],
    description: {
      en: "The latest Rog release. Calm on the surface, a relentless pull underneath — a slow descent into the current.",
      fr: "La dernière sortie de Rog. Calme en surface, courant implacable en dessous — une lente descente dans le ressac.",
    },
    featured: true,
  },
  {
    id: "5mrDfhX4XPE",
    title: "Clockwork Tongue",
    releaseDate: "2026-05-05",
    duration: "3:10",
    durationIso: "PT3M10S",
    tags: ["Electronic", "Trip-Hop", "Experimental"],
    description: {
      en: "A left turn into electronic / trip-hop territory: ticking rhythms, restless bass and a tongue that won't stay still.",
      fr: "Un virage électronique / trip-hop : rythmes mécaniques, basses agitées et une langue qui ne tient pas en place.",
    },
  },
  {
    id: "sSogsRa2H-4",
    title: "Black Tides Flow",
    releaseDate: "2026-04-14",
    duration: "4:33",
    durationIso: "PT4M33S",
    tags: ["Cinematic", "Dark", "Instrumental"],
    description: {
      en: "Dark water moving through the delta, carrying everything toward the unknown.",
      fr: "Une eau sombre qui traverse le delta et emporte tout vers l'inconnu.",
    },
  },
  {
    id: "hf3kgBgB59c",
    title: "Drowned In The Delta",
    releaseDate: "2026-04-09",
    duration: "3:51",
    durationIso: "PT3M51S",
    tags: ["Cinematic", "Ambient", "Instrumental"],
    description: {
      en: "A submerged hymn for the drowned delta — pressure, distance, and an eerie calm below the surface.",
      fr: "Un hymne englouti pour le delta noyé — pression, distance et un calme étrange sous la surface.",
    },
  },
  {
    id: "bmKYPp_ti7M",
    title: "Dredge Of The Believer",
    releaseDate: "2026-04-09",
    duration: "3:23",
    durationIso: "PT3M23S",
    tags: ["Cinematic", "Dark", "Instrumental"],
    description: {
      en: "Something heavy is pulled up from the deep, block by block: the weight of belief, dragged into the light.",
      fr: "Quelque chose de lourd remonte des profondeurs, bloc par bloc : le poids de la croyance, traîné vers la lumière.",
    },
  },
  {
    id: "bKh9Y9iAEn0",
    title: "Rust On The Code",
    releaseDate: "2026-04-09",
    duration: "3:33",
    durationIso: "PT3M33S",
    tags: ["Cinematic", "Industrial", "Instrumental"],
    description: {
      en: "Machine decay and human stubbornness — a track for the moment a system begins to corrode.",
      fr: "Décomposition des machines et entêtement humain — pour le moment où un système commence à rouiller.",
    },
  },
  {
    id: "OGNOqRnd_x4",
    title: "We Do Not Bow",
    releaseDate: "2026-04-09",
    duration: "4:33",
    durationIso: "PT4M33S",
    tags: ["Cinematic", "Anthem", "Instrumental"],
    description: {
      en: "The motto of the Rog universe: born in Morocco, forged in refusal. A slow, unbroken defiance.",
      fr: "La devise de l'univers Rog : né au Maroc, forgé par le refus. Une défiance lente et inébranlable.",
    },
  },
];

export const STREAMING_PLATFORMS: StreamingPlatform[] = [
  {
    id: "youtube",
    name: "YouTube",
    status: "live",
    url: MUSIC_ARTIST.youtubeUrl,
    icon: "youtube",
  },
  { id: "youtube-music", name: "YouTube Music", status: "soon", icon: "youtube" },
  { id: "spotify", name: "Spotify", status: "soon", icon: "disc" },
  { id: "apple-music", name: "Apple Music", status: "soon", icon: "music" },
  { id: "deezer", name: "Deezer", status: "soon", icon: "headphones" },
  { id: "amazon-music", name: "Amazon Music", status: "soon", icon: "radio" },
  { id: "soundcloud", name: "SoundCloud", status: "soon", icon: "waves" },
  { id: "bandcamp", name: "Bandcamp", status: "soon", icon: "disc" },
];

export const featuredTrack = () =>
  MUSIC_TRACKS.find((track) => track.featured) ?? MUSIC_TRACKS[0];

export const musicThumbnail = (id: string, quality: "maxresdefault" | "hqdefault" = "maxresdefault") =>
  `https://i.ytimg.com/vi/${id}/${quality}.jpg`;

export const musicWatchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;

export const musicEmbedUrl = (id: string) =>
  `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`;

export const localized = (text: LocalizedText, lang: Lang) => text[lang];
