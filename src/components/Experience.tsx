import {
  CalendarDays,
  CheckCircle2,
  MapPin,
  Trophy,
} from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { esports, roles } from "@/data/career";
import type { LocalizedText } from "@/types/career";

const text = (value: LocalizedText, lang: "en" | "fr") => value[lang];

export default function Experience() {
  const { lang, t } = useLanguage();

  return (
    <section id="experience" className="relative py-24">
      <div className="container mx-auto px-6">
        <div className="mb-14 text-center animate-fade-in">
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            {t("exp.title1")} <span className="text-gradient">{t("exp.title2")}</span>
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">{t("exp.subtitle")}</p>
        </div>

        {/* Esports highlight */}
        <div className="mx-auto mb-14 max-w-6xl overflow-hidden rounded-2xl border border-amber-500/25 bg-gradient-to-br from-amber-500/[0.06] via-background to-background">
          <div className="border-b border-amber-500/20 p-6 md:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10">
                  <Trophy className="h-6 w-6 text-amber-300" />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-amber-300">
                    {t("exp.esports.title")}
                  </p>
                  <h3 className="mt-1 text-2xl font-bold">
                    {esports.company} <span className="text-muted-foreground">· {text(esports.contract, lang)}</span>
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {text(esports.role, lang)} · 2026
                  </p>
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-4xl text-sm leading-relaxed text-muted-foreground">
              {text(esports.intro, lang)}
            </p>
          </div>

          <div className="grid gap-4 p-6 md:grid-cols-3 md:p-8">
            {esports.events.map((event) => (
              <article
                key={text(event.name, "en")}
                className="rounded-xl border border-border/80 bg-background/60 p-5"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <CalendarDays className="h-3 w-3" />
                    {text(event.period, lang)}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {text(event.location, lang)}
                  </span>
                </div>
                <h4 className="mt-2 text-base font-bold leading-snug">{text(event.name, lang)}</h4>
                <p className="mt-1 text-[11px] leading-snug text-primary">{text(event.games, lang)}</p>
                <ul className="mt-3 space-y-1.5">
                  {event.bullets.map((bullet) => (
                    <li key={text(bullet, "en")} className="flex gap-2 text-[11px] leading-snug text-muted-foreground">
                      <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-amber-400" />
                      {text(bullet, lang)}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        {/* Professional roles */}
        <div className="mx-auto max-w-6xl">
          <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            {t("exp.roles.title")}
          </h3>
          <div className="relative space-y-5 border-l border-border pl-5 md:pl-8">
            {roles.map((role) => (
              <article key={role.company} className="relative rounded-xl border border-border bg-card/60 p-5 md:p-6">
                <span className="absolute -left-[27px] top-7 h-3 w-3 rounded-full border-2 border-primary bg-background md:-left-[39px]" />
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h4 className="text-xl font-bold">{text(role.role, lang)}</h4>
                    <p className="text-sm text-primary">
                      {role.company}
                      {role.contract ? <span className="text-muted-foreground"> · {text(role.contract, lang)}</span> : null}
                    </p>
                  </div>
                  <div className="text-right text-[11px] text-muted-foreground">
                    <p className="inline-flex items-center gap-1">
                      <CalendarDays className="h-3 w-3" />
                      {text(role.period, lang)}
                    </p>
                    <p className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {text(role.location, lang)}
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text(role.summary, lang)}</p>
                <ul className="mt-3 grid gap-2 md:grid-cols-2">
                  {role.bullets.map((bullet) => (
                    <li key={text(bullet, "en")} className="flex gap-2 text-xs leading-snug text-muted-foreground">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400/80" />
                      {text(bullet, lang)}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border/70 pt-3">
                  {role.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] text-primary">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
