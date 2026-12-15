import { Users, Gamepad2, Trophy } from "lucide-react";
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
      </div>
    </section>
  );
};

export default About;
