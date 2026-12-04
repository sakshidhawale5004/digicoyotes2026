import { describe, it, expect } from "vitest";
import { CORE_SERVICES, getServiceBySlug } from "@/data/services";
import { INDUSTRIES_LIST } from "@/data/industries";
import { CASE_STUDIES } from "@/data/caseStudies";
import { INSIGHT_ARTICLES } from "@/data/insights";
import { CLIENTS, SITE } from "@/data/site";
import { getAllRoutes, render } from "@/entry-server";
import { buildLocalizedPath } from "@/lib/locale";

describe("Digital Coyotes SEO, Localization & Content Integrity", () => {
  it("uses domain email and valid international phone", () => {
    expect(SITE.email).toBe("hello@digitalcoyotes.com");
    expect(SITE.phone).toMatch(/^\+91/);
    expect(SITE.social.linkedin).toContain("linkedin.com");
    expect(SITE.founder.linkedin).toContain("linkedin.com");
  });

  it("has 10 core services (including Digital 360 & Email Marketing) and 23 industries", () => {
    expect(CORE_SERVICES).toHaveLength(10);
    const slugs = new Set(CORE_SERVICES.map((s) => s.slug));
    expect(slugs.size).toBe(10);
    expect(INDUSTRIES_LIST).toHaveLength(23);
    const industrySlugs = new Set(INDUSTRIES_LIST.map((i) => i.slug));
    expect(industrySlugs.size).toBe(23);

    for (const srv of CORE_SERVICES) {
      expect(srv.metaTitle.length).toBeGreaterThan(25);
      expect(srv.metaDescription.length).toBeGreaterThan(80);
      expect(srv.answerFirst.split(/\s+/).length).toBeGreaterThanOrEqual(25);
      expect(srv.faqs.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("maps legacy service slugs cleanly without 404s", () => {
    const legacy = getServiceBySlug("branding-and-identity");
    expect(legacy.service?.slug).toBe("branding");
    expect(legacy.isLegacy).toBe(true);

    const seoLegacy = getServiceBySlug("digital-marketing");
    expect(seoLegacy.service?.slug).toBe("seo");
  });

  it("has real client case studies and fixed client roster typos", () => {
    expect(CASE_STUDIES.length).toBeGreaterThanOrEqual(4);
    expect(CLIENTS.some((c) => c.name === "La Aesthetics")).toBe(true);
    expect(CLIENTS.some((c) => c.name === "La Aesthstique")).toBe(false);
  });

  it("builds idempotent localized paths for en, en-us, and ar-ae", () => {
    expect(buildLocalizedPath("/", "en")).toBe("/");
    expect(buildLocalizedPath("/", "en-us")).toBe("/en-us");
    expect(buildLocalizedPath("/", "ar-ae")).toBe("/ar-ae");
    expect(buildLocalizedPath("/en-us/services/seo", "ar-ae")).toBe("/ar-ae/services/seo");
    expect(buildLocalizedPath("/ar-ae/contact", "en")).toBe("/contact");
  });

  it("pre-renders all en, en-us, and ar-ae routes with hreflang, RTL, and SEO metadata", () => {
    const routes = getAllRoutes();
    expect(routes.length).toBe(159);

    for (const route of routes) {
      const { html, seo } = render(route);
      expect(html.length).toBeGreaterThan(500);
      expect(seo).not.toBeNull();
      expect(seo?.title).toBeTruthy();
      expect(seo?.description).toBeTruthy();
      expect(seo?.canonical).toContain("https://digitalcoyotes.com");
      expect(seo?.alternates).toHaveLength(4);
      expect(seo?.resolvedImage).toBeTruthy();
      expect(seo?.resolvedImage).not.toContain("lovable");
    }

    const usHome = render("/en-us");
    expect(usHome.seo?.htmlLang).toBe("en-US");
    expect(usHome.seo?.dir).toBe("ltr");
    expect(usHome.html).toContain("US Growth");

    const arHome = render("/ar-ae");
    expect(arHome.seo?.htmlLang).toBe("ar-AE");
    expect(arHome.seo?.dir).toBe("rtl");
    expect(arHome.html).toContain('dir="rtl"');
    expect(arHome.html).toContain("دبي");

    const contactPage = render("/contact");
    expect(contactPage.html).toContain('id="schedule-call"');
    expect(contactPage.html).toContain("Schedule a Strategy Meeting");
  });

  it("has 2026 insights articles with valid slugs", () => {
    expect(INSIGHT_ARTICLES.length).toBeGreaterThanOrEqual(6);
    for (const article of INSIGHT_ARTICLES) {
      expect(article.dateIso.startsWith("2026-")).toBe(true);
      expect(article.sections.length).toBeGreaterThanOrEqual(2);
    }
  });
});
