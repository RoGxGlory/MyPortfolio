import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  ArrowDown,
  Github,
  Linkedin,
  Mail,
  FileDown,
  Youtube,
  ChevronDown,
} from "lucide-react";
import { useEffect, useState } from "react";
import heroBg from "@/assets/hero-bg.jpg";
import { useLanguage } from "@/i18n/LanguageProvider";

const Hero = () => {
  const { lang, t } = useLanguage();
  const [cvLang, setCvLang] = useState<"fr" | "en">(lang);

  useEffect(() => {
    setCvLang(lang);
  }, [lang]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background Image — rendered as a real <img> so it can be the LCP element */}
      <img
        src={heroBg}
        alt=""
        aria-hidden="true"
        width={1920}
        height={1080}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover opacity-30"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 gradient-hero" />

      {/* Animated Gradient Orbs */}
      <div className="absolute left-20 top-20 h-72 w-72 animate-float rounded-full bg-primary/30 blur-3xl" />
      <div
        className="absolute bottom-20 right-20 h-96 w-96 animate-float rounded-full bg-accent/30 blur-3xl"
        style={{ animationDelay: "2s" }}
      />

      {/* Content */}
      <div className="container relative z-10 mx-auto px-6">
        <div className="space-y-6 text-center animate-fade-in">
          <h1 className="text-5xl font-bold md:text-7xl">
            <span className="text-gradient">Benabdeljalil Rayane</span>
            <span className="mt-4 block text-xl font-medium text-muted-foreground md:text-2xl">
              {t("hero.role")}
            </span>
          </h1>

          <p className="mx-auto max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {t("hero.tagline")}
          </p>

          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/[0.06] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {t("hero.availability")}
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Button
              size="lg"
              className="glow-primary bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={() => scrollToSection("projects")}
            >
              {t("hero.viewWork")}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-border hover:bg-card"
              onClick={() => scrollToSection("contact")}
            >
              {t("hero.contact")}
            </Button>
          </div>

          <div className="flex justify-center gap-7 pt-8">
            <a
              href="https://github.com/RoGxGlory"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("hero.github")}
              className="text-muted-foreground transition-all hover:scale-110 hover:text-primary"
            >
              <Github className="h-9 w-9" />
            </a>
            <a
              href="https://www.linkedin.com/in/rayane-benabdeljalil-"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("hero.linkedin")}
              className="text-muted-foreground transition-all hover:scale-110 hover:text-primary"
            >
              <Linkedin className="h-9 w-9" />
            </a>
            <a
              href="mailto:benabdeljalilrayane1@gmail.com"
              aria-label={t("hero.email")}
              className="text-muted-foreground transition-all hover:scale-110 hover:text-primary"
            >
              <Mail className="h-9 w-9" />
            </a>
            <a
              href="https://www.youtube.com/@BenabRayane"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("hero.youtube")}
              title="YouTube"
              className="text-muted-foreground transition-all hover:scale-110 hover:text-primary"
            >
              <Youtube className="h-9 w-9" />
            </a>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  aria-label={t("hero.downloadCv")}
                  title={t("hero.downloadCv")}
                  className="flex flex-col items-center text-muted-foreground transition-all hover:scale-110 hover:text-primary"
                >
                  <FileDown className="h-9 w-9" />
                  <span className="mt-0.5 text-[10px] font-bold uppercase tracking-wider">
                    {cvLang.toUpperCase()}
                  </span>
                  <ChevronDown className="-mt-0.5 h-3 w-3" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="center" className="min-w-[10rem]">
                <DropdownMenuItem asChild>
                  <a
                    href={`${import.meta.env.BASE_URL}CV_FR.pdf`}
                    download="CV_FR.pdf"
                    onClick={() => setCvLang("fr")}
                    className="cursor-pointer"
                  >
                    <span className="mr-2">🇫🇷</span> {t("hero.cvFr")}
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a
                    href={`${import.meta.env.BASE_URL}CV_ENG.pdf`}
                    download="CV_ENG.pdf"
                    onClick={() => setCvLang("en")}
                    className="cursor-pointer"
                  >
                    <span className="mr-2">🇬🇧</span> {t("hero.cvEn")}
                  </a>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={() => scrollToSection("about")}
        aria-label={t("hero.scrollAbout")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
      >
        <ArrowDown className="h-6 w-6 text-muted-foreground" />
      </button>
    </section>
  );
};

export default Hero;
