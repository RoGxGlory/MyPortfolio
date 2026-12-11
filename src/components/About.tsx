import { Users, Gamepad2, Youtube, Trophy } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";

const About = () => {
  const { t } = useLanguage();

  const cards = [
    { icon: Gamepad2, title: t("about.game.title"), desc: t("about.game.desc") },
    { icon: Trophy, title: t("about.esports.title"), desc: t("about.esports.desc") },
    { icon: Users, title: t("about.community.title"), desc: t("about.community.desc") },
  ];

  return (
    <section id="about" className="relative py-24">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center animate-fade-in">
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            {t("about.title1")} <span className="text-gradient">{t("about.title2")}</span>
          </h2>
          <p className="text-lg text-muted-foreground">{t("about.subtitle")}</p>
          <p className="mx-auto mt-4 max-w-3xl text-muted-foreground">{t("about.intro")}</p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {cards.map((card) => (
            <div
              key={card.title}
              className="glass-card rounded-2xl p-7 transition-transform duration-300 hover:scale-105"
            >
              <div className="gradient-primary mb-5 flex h-12 w-12 items-center justify-center rounded-xl">
                <card.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="mb-2 text-lg font-bold">{card.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{card.desc}</p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-16 max-w-5xl">
          <div className="mb-8 text-center">
            <h3 className="text-3xl font-bold">
              {t("about.beyond.title1")}{" "}
              <span className="text-gradient">{t("about.beyond.title2")}</span>
            </h3>
            <p className="mt-2 text-muted-foreground">{t("about.beyond.subtitle")}</p>
          </div>
          <a
            href="https://www.youtube.com/@BenabRayane"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card mx-auto flex max-w-2xl items-center gap-5 rounded-2xl p-7 transition-transform duration-300 hover:scale-[1.02]"
          >
            <div className="gradient-primary flex h-14 w-14 shrink-0 items-center justify-center rounded-xl">
              <Youtube className="h-7 w-7 text-primary-foreground" />
            </div>
            <div>
              <h3 className="text-xl font-bold">{t("about.music.card.title")}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{t("about.music.card.desc")}</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
