import { createContext, useContext, useEffect, ReactNode } from "react";
import { SITE } from "@/data/site";
import { buildLocalizedPath, useLocale } from "@/lib/locale";

export interface HreflangLink {
  hrefLang: string;
  href: string;
}

export interface SeoConfig {
  title: string;
  description: string;
  path: string;
  ogType?: "website" | "article";
  ogImage?: string;
  noindex?: boolean;
  schemas?: Record<string, unknown>[];
}

export interface CollectedSeo extends SeoConfig {
  canonical: string;
  resolvedImage: string;
  htmlLang: string;
  dir: "ltr" | "rtl";
  ogLocale: string;
  alternates: HreflangLink[];
}

const SeoCollectorContext = createContext<{ setSeo?: (data: CollectedSeo) => void }>({});

export const SeoProvider = ({
  children,
  onCollect,
}: {
  children: ReactNode;
  onCollect?: (data: CollectedSeo) => void;
}) => {
  return (
    <SeoCollectorContext.Provider value={{ setSeo: onCollect }}>
      {children}
    </SeoCollectorContext.Provider>
  );
};

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export const SeoHead = ({
  title,
  description,
  path,
  ogType = "website",
  ogImage = SITE.defaultOgImage,
  noindex = false,
  schemas = [],
}: SeoConfig) => {
  const { setSeo } = useContext(SeoCollectorContext);
  const { locale, meta } = useLocale();

  const normalizedBasePath = path === "/" ? "/" : path.replace(/\/+$/, "");
  const localizedPath = buildLocalizedPath(normalizedBasePath, locale);
  const canonical = `${SITE.url}${localizedPath === "/" ? "/" : localizedPath}`;
  const resolvedImage = ogImage.startsWith("http") ? ogImage : `${SITE.url}${ogImage}`;

  const ogLocale =
    locale === "ar-ae" ? "ar_AE" : locale === "en-us" ? "en_US" : "en_IN";

  const alternates: HreflangLink[] = [
    { hrefLang: "en", href: `${SITE.url}${buildLocalizedPath(normalizedBasePath, "en")}` },
    { hrefLang: "en-US", href: `${SITE.url}${buildLocalizedPath(normalizedBasePath, "en-us")}` },
    { hrefLang: "ar-AE", href: `${SITE.url}${buildLocalizedPath(normalizedBasePath, "ar-ae")}` },
    { hrefLang: "x-default", href: `${SITE.url}${buildLocalizedPath(normalizedBasePath, "en")}` },
  ];

  if (setSeo) {
    setSeo({
      title,
      description,
      path: localizedPath,
      ogType,
      ogImage,
      noindex,
      schemas,
      canonical,
      resolvedImage,
      htmlLang: meta.htmlLang,
      dir: meta.dir,
      ogLocale,
      alternates,
    });
  }

  useEffect(() => {
    document.title = title;
    upsertMeta("name", "description", description);
    upsertLink("canonical", canonical);

    if (noindex) {
      upsertMeta("name", "robots", "noindex, nofollow");
    } else {
      const existingRobots = document.head.querySelector('meta[name="robots"]');
      if (existingRobots) existingRobots.remove();
    }

    upsertMeta("property", "og:site_name", SITE.name);
    upsertMeta("property", "og:locale", ogLocale);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:type", ogType);
    upsertMeta("property", "og:url", canonical);
    upsertMeta("property", "og:image", resolvedImage);

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:site", SITE.twitterHandle);
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", resolvedImage);

    document.head.querySelectorAll('link[data-dc-hreflang="true"]').forEach((n) => n.remove());
    alternates.forEach((alt) => {
      const link = document.createElement("link");
      link.rel = "alternate";
      link.hreflang = alt.hrefLang;
      link.href = alt.href;
      link.setAttribute("data-dc-hreflang", "true");
      document.head.appendChild(link);
    });

    document.head.querySelectorAll('script[data-dc-seo="true"]').forEach((n) => n.remove());
    schemas.forEach((schema) => {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-dc-seo", "true");
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });
  }, [title, description, canonical, ogLocale, ogType, resolvedImage, noindex, schemas]);

  return null;
};

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${SITE.url}/#organization`,
    name: SITE.name,
    url: SITE.url,
    logo: `${SITE.url}/favicon.png`,
    image: `${SITE.url}${SITE.defaultOgImage}`,
    description: SITE.tagline,
    foundingDate: "2021",
    founder: {
      "@type": "Person",
      name: SITE.founder.name,
      jobTitle: SITE.founder.role,
      sameAs: SITE.founder.linkedin,
    },
    email: SITE.email,
    telephone: SITE.phoneRaw,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Express Zone, Western Express Hwy, Opp. Reliance Energy, Malad East",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      postalCode: "400063",
      addressCountry: "IN",
    },
    areaServed: ["India", "United Arab Emirates", "United Kingdom", "United States"],
    sameAs: [SITE.social.facebook, SITE.social.instagram, SITE.social.linkedin],
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE.url}${item.path === "/" ? "/" : item.path}`,
    })),
  };
}

export function buildFaqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };
}

export function buildServiceSchema({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${SITE.url}${path}`,
    provider: {
      "@id": `${SITE.url}/#organization`,
    },
    areaServed: ["India", "United Arab Emirates", "United Kingdom", "United States"],
  };
}

export function buildArticleSchema({
  title,
  description,
  path,
  datePublished,
  authorName,
  authorRole,
  image,
}: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  authorName: string;
  authorRole: string;
  image: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: `${SITE.url}${path}`,
    image: image.startsWith("http") ? image : `${SITE.url}${image}`,
    datePublished,
    dateModified: datePublished,
    author: {
      "@type": "Person",
      name: authorName,
      jobTitle: authorRole,
    },
    publisher: {
      "@id": `${SITE.url}/#organization`,
    },
  };
}
