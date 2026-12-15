import { Helmet } from "react-helmet-async";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Credentials from "@/components/Credentials";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import MusicSection from "@/components/MusicSection";
import Contact from "@/components/Contact";
import { useLanguage } from "@/i18n/LanguageProvider";

const Index = () => {
  const { lang, t, localizePath } = useLanguage();
  const siteUrl = "https://rayanebenabdeljalil.com";
  const title =
    lang === "fr"
      ? "Rayane Benabdeljalil — Développeur de jeux & arbitre e-sport"
      : "Rayane Benabdeljalil — Game Developer & Esports Referee";
  const description =
    lang === "fr"
      ? "Portfolio de Rayane Benabdeljalil — développeur de jeux C++/Unreal/Unity, fondateur de Havoc Interactive, arbitre e-sport et créateur. Projets, parcours, documentation et contact."
      : "Portfolio of Rayane Benabdeljalil — C++/Unreal/Unity game developer, founder of Havoc Interactive, esports referee and creator. Projects, experience, documentation and contact.";

  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Rayane Benabdeljalil",
    jobTitle:
      lang === "fr"
        ? "Développeur de jeux & arbitre e-sport"
        : "Game Developer & Esports Referee",
    url: siteUrl,
    founder: { "@type": "Organization", name: "Havoc Interactive" },
    worksFor: { "@type": "Organization", name: "Havoc Interactive" },
    alumniOf: [
      { "@type": "EducationalOrganization", name: "G. Tech (Gaming Campus)" },
      { "@type": "EducationalOrganization", name: "Futurae" },
    ],
    knowsLanguage: ["French", "English", "Arabic", "Darija", "Spanish", "Russian"],
    knowsAbout: [
      "Game Development",
      "Unreal Engine",
      "Unity",
      "C++",
      "C#",
      "Multiplayer Programming",
      "Esports Refereeing",
      "Community Management",
      "Music Production",
    ],
    sameAs: [
      "https://github.com/RoGxGlory",
      "https://www.linkedin.com/in/rayane-benabdeljalil-",
      "https://www.youtube.com/@BenabRayane",
    ],
  };

  const organizationLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Havoc Interactive",
    description:
      lang === "fr"
        ? "Studio de jeux indépendant fondé par Rayane Benabdeljalil, créateur de HAVOC: The New Reckoning et SpellBound: Survival."
        : "Independent game studio founded by Rayane Benabdeljalil, creator of HAVOC: The New Reckoning and SpellBound: Survival.",
    url: siteUrl,
    founder: { "@type": "Person", name: "Rayane Benabdeljalil", url: siteUrl },
    makesOffer: [
      { "@type": "VideoGame", name: "HAVOC: The New Reckoning", url: "https://havocthenewreckoning.org/" },
      { "@type": "VideoGame", name: "SpellBound: Survival", url: "https://spellboundsurvival.com" },
    ],
  };

  const websiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: title,
    url: siteUrl,
    inLanguage: lang === "fr" ? "fr-FR" : "en-US",
  };

  const canonical = `${siteUrl}${localizePath("/")}`;

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <html lang={lang} />
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonical} />
        <link rel="alternate" hrefLang="en" href={`${siteUrl}/`} />
        <link rel="alternate" hrefLang="fr" href={`${siteUrl}/fr`} />
        <link rel="alternate" hrefLang="x-default" href={`${siteUrl}/`} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content={lang === "fr" ? "fr_FR" : "en_US"} />
        <script type="application/ld+json">{JSON.stringify(personLd)}</script>
        <script type="application/ld+json">{JSON.stringify(organizationLd)}</script>
        <script type="application/ld+json">{JSON.stringify(websiteLd)}</script>
      </Helmet>
      <Navigation />
      <main>
        <Hero />
        <About />
        <Experience />
        <Credentials />
        <Skills />
        <Projects />
        <MusicSection />
        <Contact />
      </main>

      <footer className="border-t border-border py-8 text-center text-muted-foreground">
        <p>{t("footer.copyright")}</p>
      </footer>
    </div>
  );
};

export default Index;
