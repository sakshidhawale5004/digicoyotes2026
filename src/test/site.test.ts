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

  it("builds idempotent localized paths for en and ar-ae", () => {
    expect(buildLocalizedPath("/", "en")).toBe("/");
    expect(buildLocalizedPath("/", "ar-ae")).toBe("/ar-ae");
    expect(buildLocalizedPath("/services/seo", "ar-ae")).toBe("/ar-ae/services/seo");
    expect(buildLocalizedPath("/ar-ae/contact", "en")).toBe("/contact");
  });

  it("pre-renders all en and ar-ae routes with hreflang, RTL, and SEO metadata", () => {
    const routes = getAllRoutes();
    expect(routes.length).toBe(106);

    for (const route of routes) {
      const { html, seo } = render(route);
      expect(html.length).toBeGreaterThan(500);
      expect(seo).not.toBeNull();
      expect(seo?.title).toBeTruthy();
      expect(seo?.description).toBeTruthy();
      expect(seo?.canonical).toContain("https://digitalcoyotes.com");
      expect(seo?.alternates).toHaveLength(3);
      expect(seo?.resolvedImage).toBeTruthy();
      expect(seo?.resolvedImage).not.toContain("lovable");
    }

    const arHome = render("/ar-ae");
    expect(arHome.seo?.htmlLang).toBe("ar-AE");
    expect(arHome.seo?.dir).toBe("rtl");
    expect(arHome.html).toContain('dir="rtl"');
    expect(arHome.html).toContain("دبي");

    const contactPage = render("/contact");
    expect(contactPage.html).toContain('id="schedule-call"');
    expect(contactPage.html).toContain("Schedule a Strategy Meeting");
  });

  it("excludes agency pricing and renders the updated Home & Phitany-style About sections", () => {
    const home = render("/");
    expect(home.html).toContain("How each channel moves from audit to measurable pipeline");
    expect(home.html).toContain("Websites &amp; Apps");
    expect(home.html).toContain("The Digital Coyotes Approach");
    expect(home.html).toContain("Trusted by growing brands across industries");
    expect(home.html).not.toContain("What actually changes inside a Digital Coyotes build");
    expect(home.html).not.toMatch(/₹25,000|₹45,000|\$350|\$650|AED 1,300|AED 2,400|Estimated Budget/i);

    const aboutPage = render("/about");
    expect(aboutPage.html).toContain("Path To Innovation");
    expect(aboutPage.html).toContain("The team");
    expect(aboutPage.html).toContain("The idea");
    expect(aboutPage.html).toContain("Get in touch");
    expect(aboutPage.html).not.toMatch(/₹|AED|USD|\$[0-9]|Estimated Budget/i);

    const seoPage = render("/services/seo");
    expect(seoPage.html).not.toMatch(/₹25,000|\$350|AED 1,300/i);

    const contactPage = render("/contact");
    expect(contactPage.html).not.toContain("Estimated Budget");

    const caseStudies = render("/case-studies");
    expect(caseStudies.html).toContain("Digital marketing case studies");
    expect(caseStudies.html).not.toMatch(/₹|AED|USD|\$[0-9]|Estimated Budget/i);

    const insightsPage = render("/insights");
    expect(insightsPage.html).toContain("Latest Thinking, Insights and News from Digital Coyotes");
    expect(insightsPage.html).toContain("Further Articles");
    expect(insightsPage.html).not.toMatch(/₹|AED|USD|\$[0-9]|Estimated Budget/i);

    const clientsPage = render("/clients");
    expect(clientsPage.html).toContain("Brands that grow with Digital Coyotes");
    expect(clientsPage.html).toContain("Inside our flagship client engagements");
    expect(clientsPage.html).not.toMatch(/₹|AED|USD|\$[0-9]|Estimated Budget/i);

    const dermatiqua = render("/case-studies/dermatiqua");
    expect(dermatiqua.html).not.toMatch(/₹|AED|USD|\$[0-9]/i);
  });

  it("has 2026 insights articles with valid slugs", () => {
    expect(INSIGHT_ARTICLES.length).toBeGreaterThanOrEqual(6);
    for (const article of INSIGHT_ARTICLES) {
      expect(article.dateIso.startsWith("2026-")).toBe(true);
      expect(article.sections.length).toBeGreaterThanOrEqual(2);
    }
  });
});
