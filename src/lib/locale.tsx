import { createContext, useContext, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { DICTIONARY, Locale, LOCALES, LocalizedDictionary } from "@/data/i18n";

export function detectLocaleFromPath(pathname: string): Locale {
  if (pathname === "/en-us" || pathname.startsWith("/en-us/")) return "en-us";
  if (pathname === "/ar-ae" || pathname.startsWith("/ar-ae/")) return "ar-ae";
  return "en";
}

export function stripLocalePrefix(pathname: string): string {
  if (pathname === "/en-us" || pathname === "/ar-ae") return "/";
  if (pathname.startsWith("/en-us/")) return pathname.slice("/en-us".length) || "/";
  if (pathname.startsWith("/ar-ae/")) return pathname.slice("/ar-ae".length) || "/";
  return pathname || "/";
}

export function buildLocalizedPath(basePath: string, locale: Locale): string {
  const withSlash = basePath.startsWith("/") ? basePath : `/${basePath}`;
  const clean = stripLocalePrefix(withSlash);
  const prefix = locale === "en" ? "" : `/${locale}`;
  if (clean === "/") return prefix || "/";
  return `${prefix}${clean}`;
}

interface LocaleContextValue {
  locale: Locale;
  meta: (typeof LOCALES)[number];
  t: LocalizedDictionary;
  l: (path: string) => string;
  basePath: string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export const LocaleProvider = ({ children }: { children: React.ReactNode }) => {
  const { pathname } = useLocation();
  const locale = detectLocaleFromPath(pathname);
  const meta = LOCALES.find((item) => item.code === locale) ?? LOCALES[0];
  const basePath = stripLocalePrefix(pathname);
  const t = DICTIONARY[locale];

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = meta.htmlLang;
      document.documentElement.dir = meta.dir;
    }
  }, [meta.htmlLang, meta.dir]);

  return (
    <LocaleContext.Provider
      value={{
        locale,
        meta,
        t,
        l: (path: string) => buildLocalizedPath(path, locale),
        basePath,
      }}
    >
      <div
        dir={meta.dir}
        lang={meta.htmlLang}
        style={meta.dir === "rtl" ? { fontFamily: "'Cairo', 'Open Sans', sans-serif" } : undefined}
      >
        {children}
      </div>
    </LocaleContext.Provider>
  );
};

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    const meta = LOCALES[0];
    return {
      locale: "en" as Locale,
      meta,
      t: DICTIONARY.en,
      l: (path: string) => path,
      basePath: "/",
    };
  }
  return ctx;
}
