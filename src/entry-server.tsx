import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { AppRoutes, AppShell } from "./App";
import { CollectedSeo, SeoProvider } from "./lib/seo";
import { CORE_SERVICES } from "./data/services";
import { INDUSTRIES_LIST } from "./data/industries";
import { CASE_STUDIES } from "./data/caseStudies";
import { INSIGHT_ARTICLES } from "./data/insights";
import { SITE } from "./data/site";
import { buildLocalizedPath } from "./lib/locale";
import { Locale } from "./data/i18n";

export const SITE_URL = SITE.url;

const BASE_ROUTES = [
  "/",
  "/about",
  "/contact",
  "/clients",
  "/case-studies",
  ...CASE_STUDIES.map((c) => `/case-studies/${c.slug}`),
  ...CORE_SERVICES.map((s) => `/services/${s.slug}`),
  "/industries",
  ...INDUSTRIES_LIST.map((i) => `/industries/${i.slug}`),
  "/insights",
  ...INSIGHT_ARTICLES.map((a) => `/insights/${a.slug}`),
  "/privacy-policy",
  "/terms",
  "/cookie-policy",
];

export function getAllRoutes(): string[] {
  const locales: Locale[] = ["en", "en-us", "ar-ae"];
  return locales.flatMap((loc) => BASE_ROUTES.map((route) => buildLocalizedPath(route, loc)));
}

export function render(url: string) {
  let collectedSeo: CollectedSeo | null = null;

  const html = renderToString(
    <SeoProvider
      onCollect={(data) => {
        collectedSeo = data;
      }}
    >
      <AppShell>
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </AppShell>
    </SeoProvider>
  );

  return { html, seo: collectedSeo };
}
