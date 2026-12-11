import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";

const NotFound = () => {
  const location = useLocation();
  const { t, localizePath } = useLanguage();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold text-foreground">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">{t("notFound.message")}</p>
        <Link to={localizePath("/")} className="text-primary underline hover:text-primary/80">
          {t("notFound.home")}
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
