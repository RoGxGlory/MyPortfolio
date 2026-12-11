import {
  BadgeCheck,
  CircleDot,
  GraduationCap,
  Languages as LanguagesIcon,
  MapPin,
} from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";
import {
  availability,
  certifications,
  education,
  languages,
} from "@/data/career";

export default function Credentials() {
  const { lang, t } = useLanguage();

  return (
    <section id="education" className="relative py-24">
      <div className="container mx-auto px-6">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-4xl font-bold md:text-5xl">
            {t("exp.credentials.title")}
          </h2>
        </div>

        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
          {/* Education */}
          <div className="rounded-2xl border border-border bg-card/60 p-6">
            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
              <GraduationCap className="h-4 w-4" />
              {t("exp.education.title")}
            </h3>
            <div className="space-y-4">
              {education.map((item) => (
                <div key={`${item.school}-${item.years}`} className="border-l-2 border-primary/30 pl-4">
                  <p className="font-semibold">{item.school}</p>
                  <p className="text-sm text-muted-foreground">{item.degree[lang]}</p>
                  <p className="mt-0.5 text-[11px] font-medium text-primary">{item.years}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="rounded-2xl border border-border bg-card/60 p-6">
            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
              <BadgeCheck className="h-4 w-4" />
              {t("exp.certifications.title")}
            </h3>
            <ul className="space-y-3">
              {certifications.map((certification) => (
                <li key={`${certification.name.en}-${certification.year}`} className="flex items-start justify-between gap-4">
                  <span className="text-sm text-muted-foreground">{certification.name[lang]}</span>
                  <span className="shrink-0 text-[11px] font-medium text-primary">{certification.year}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Languages */}
          <div className="rounded-2xl border border-border bg-card/60 p-6">
            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
              <LanguagesIcon className="h-4 w-4" />
              {t("exp.languages.title")}
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {languages.map((language) => (
                <div key={language.name.en} className="flex items-baseline justify-between gap-2 border-b border-border/60 pb-2">
                  <span className="text-sm text-muted-foreground">{language.name[lang]}</span>
                  <span className="text-[11px] font-semibold text-foreground">{language.level[lang]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Availability */}
          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.04] p-6">
            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-emerald-300">
              <CircleDot className="h-4 w-4" />
              {t("exp.availability.title")}
            </h3>
            <div className="space-y-3">
              <p className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    {t("exp.availability.location")}
                  </span>
                  {availability.location[lang]}
                </span>
              </p>
              <p className="flex items-start gap-2 text-sm text-muted-foreground">
                <CircleDot className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    {t("exp.availability.status")}
                  </span>
                  {availability.status[lang]}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
