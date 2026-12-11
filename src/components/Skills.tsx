import { Code2, Gamepad2, Globe, Server, Trophy } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { skillGroups } from "@/data/career";
import type { SkillGroup } from "@/types/career";

const icons = [Gamepad2, Server, Globe, Code2, Trophy];

const Skills = () => {
  const { lang, t } = useLanguage();
  const [selected, setSelected] = useState<SkillGroup | null>(null);

  return (
    <section id="skills" className="relative py-24">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center animate-fade-in">
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            {t("skills.title1")}{" "}
            <span className="text-gradient">{t("skills.title2")}</span>
          </h2>
          <p className="text-lg text-muted-foreground">{t("skills.subtitle")}</p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = icons[index] ?? Code2;
            return (
              <Dialog key={group.title.en}>
                <DialogTrigger asChild>
                  <button
                    className="glass-card group w-full cursor-pointer rounded-xl p-6 text-left transition-all duration-300 hover:scale-105"
                    onClick={() => setSelected(group)}
                  >
                    <div className="mb-4 flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">{group.title[lang]}</h3>
                        <p className="mt-1 line-clamp-2 text-[11px] text-muted-foreground">
                          {group.description[lang]}
                        </p>
                      </div>
                    </div>
                  </button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      {group.title[lang]}
                    </DialogTitle>
                    <DialogDescription className="pt-4 text-base">
                      {group.description[lang]}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-border bg-muted/40 px-2.5 py-1 text-xs text-muted-foreground"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </DialogContent>
              </Dialog>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
