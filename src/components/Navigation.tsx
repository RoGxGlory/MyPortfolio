import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";
import LanguageToggle from "@/components/LanguageToggle";

interface NavItem {
  key: string;
  href: string;
  route?: string;
}

const navItems: NavItem[] = [
  { key: "nav.home", href: "home" },
  { key: "nav.about", href: "about" },
  { key: "nav.experience", href: "experience" },
  { key: "nav.skills", href: "skills" },
  { key: "nav.projects", href: "projects" },
  { key: "nav.music", href: "music", route: "/music" },
  { key: "nav.contact", href: "contact" },
];

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t, localizePath } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const homePath = localizePath("/");
  const isHome = location.pathname === homePath;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    if (isHome) {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(`${homePath}#${id}`);
    }
  };

  const handleNav = (item: NavItem) => {
    if (item.route) {
      setIsOpen(false);
      navigate(localizePath(item.route));
      return;
    }
    scrollToSection(item.href);
  };

  const goHome = () => {
    setIsOpen(false);
    if (isHome) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate(homePath);
    }
  };

  return (
    <nav
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-card shadow-lg" : ""
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <button
            onClick={goHome}
            className="text-2xl font-bold text-gradient"
          >
            Portfolio
          </button>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNav(item)}
                className={`text-sm transition-colors hover:text-foreground ${
                  item.route && location.pathname === localizePath(item.route)
                    ? "text-foreground"
                    : "text-muted-foreground"
                }`}
              >
                {t(item.key)}
              </button>
            ))}
            <LanguageToggle />
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-1 md:hidden">
            <LanguageToggle />
            <Button
              variant="ghost"
              size="icon"
              aria-label={isOpen ? t("nav.closeMenu") : t("nav.openMenu")}
              aria-expanded={isOpen}
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="space-y-2 pb-2 pt-4 md:hidden">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNav(item)}
                className="block w-full py-2 text-left text-muted-foreground transition-colors hover:text-foreground"
              >
                {t(item.key)}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
