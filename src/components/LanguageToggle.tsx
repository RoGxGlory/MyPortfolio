import { useNavigate } from "react-router-dom";
import { Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/LanguageProvider";

export default function LanguageToggle() {
  const { lang, t, switchLangPath } = useLanguage();
  const navigate = useNavigate();
  const target = lang === "en" ? "fr" : "en";

  return (
    <Button
      variant="ghost"
      size="sm"
      className="gap-1.5 px-2 text-xs font-semibold uppercase tracking-wider"
      onClick={() => navigate(switchLangPath(target))}
      aria-label={t("nav.switchToFrench")}
      title={t("nav.switchToFrench")}
    >
      <Languages className="h-4 w-4" />
      {target.toUpperCase()}
    </Button>
  );
}
