import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";
import { useLocation } from "react-router-dom";
import type { Lang } from "@/types/career";
import { translate } from "./translations";

interface LanguageContextValue {
  lang: Lang;
  t: (key: string, vars?: Record<string, string | number>) => string;
  localizePath: (path: string) => string;
  switchLangPath: (target: Lang) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const isFrenchPath = (pathname: string) =>
  pathname === "/fr" || pathname.startsWith("/fr/");

const stripFrenchPrefix = (pathname: string) => {
  if (pathname === "/fr") return "/";
  if (pathname.startsWith("/fr/")) return pathname.slice(3);
  return pathname;
};

const splitPath = (path: string) => {
  const hashIndex = path.indexOf("#");
  const hash = hashIndex >= 0 ? path.slice(hashIndex) : "";
  const beforeHash = hashIndex >= 0 ? path.slice(0, hashIndex) : path;
  const queryIndex = beforeHash.indexOf("?");
  const query = queryIndex >= 0 ? beforeHash.slice(queryIndex) : "";
  const pathname = queryIndex >= 0 ? beforeHash.slice(0, queryIndex) : beforeHash;
  return { pathname, query, hash };
};

const isExternal = (path: string) => /^(https?:|mailto:|tel:)/i.test(path);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const location = useLocation();
  const lang: Lang = isFrenchPath(location.pathname) ? "fr" : "en";

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<LanguageContextValue>(() => {
    const localizePath = (path: string) => {
      if (!path || isExternal(path)) return path;
      const { pathname, query, hash } = splitPath(path);
      if (!pathname || pathname.startsWith("#")) return path;
      const clean = stripFrenchPrefix(pathname);
      if (lang === "fr") {
        const prefixed = clean === "/" ? "/fr" : `/fr${clean}`;
        return `${prefixed}${query}${hash}`;
      }
      return `${clean}${query}${hash}`;
    };

    const switchLangPath = (target: Lang) => {
      const clean = stripFrenchPrefix(location.pathname);
      const localized = target === "fr" ? (clean === "/" ? "/fr" : `/fr${clean}`) : clean;
      return `${localized}${location.search}${location.hash}`;
    };

    return {
      lang,
      t: (key, vars) => translate(key, lang, vars),
      localizePath,
      switchLangPath,
    };
  }, [lang, location.pathname, location.search, location.hash]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

export const formatDate = (value: string | undefined, lang: Lang) => {
  if (!value) return "";
  const date = new Date(`${value.slice(0, 10)}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};
