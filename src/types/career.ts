export type Lang = "en" | "fr";

/** A small bilingual string pair used by site-owned content (career, skills, etc.). */
export interface LocalizedText {
  en: string;
  fr: string;
}

export interface EsportsEvent {
  name: LocalizedText;
  period: LocalizedText;
  location: LocalizedText;
  games: LocalizedText;
  bullets: LocalizedText[];
}

export interface ExperienceRole {
  company: string;
  role: LocalizedText;
  contract?: LocalizedText;
  period: LocalizedText;
  location: LocalizedText;
  summary: LocalizedText;
  bullets: LocalizedText[];
  tags: string[];
}

export interface EducationItem {
  school: string;
  degree: LocalizedText;
  years: string;
  location?: LocalizedText;
}

export interface Certification {
  name: LocalizedText;
  year: string;
}

export interface LanguageItem {
  name: LocalizedText;
  level: LocalizedText;
}

export interface SkillGroup {
  title: LocalizedText;
  description: LocalizedText;
  items: string[];
}

export interface Availability {
  location: LocalizedText;
  status: LocalizedText;
}
