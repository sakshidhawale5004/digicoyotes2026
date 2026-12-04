import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, "dist-ssr");
const publicDir = path.join(rootDir, "public");

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildHeadTags(seo) {
  if (!seo) return "";
  const tags = [
    `<title>${escapeHtml(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtml(seo.description)}" />`,
    `<link rel="canonical" href="${escapeHtml(seo.canonical)}" />`,
    seo.noindex ? `<meta name="robots" content="noindex, nofollow" />` : null,
    `<meta property="og:site_name" content="Digital Coyotes" />`,
    `<meta property="og:locale" content="${escapeHtml(seo.ogLocale || "en_IN")}" />`,
    `<meta property="og:title" content="${escapeHtml(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(seo.description)}" />`,
    `<meta property="og:type" content="${escapeHtml(seo.ogType || "website")}" />`,
    `<meta property="og:url" content="${escapeHtml(seo.canonical)}" />`,
    `<meta property="og:image" content="${escapeHtml(seo.resolvedImage)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:site" content="@digitalcoyotes" />`,
    `<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(seo.resolvedImage)}" />`,
  ].filter(Boolean);

  for (const alt of seo.alternates || []) {
    tags.push(
      `<link rel="alternate" hreflang="${escapeHtml(alt.hrefLang)}" href="${escapeHtml(alt.href)}" data-dc-hreflang="true" />`
    );
  }

  for (const schema of seo.schemas || []) {
    tags.push(
      `<script type="application/ld+json" data-dc-seo="true">${JSON.stringify(schema)}</script>`
    );
  }
  return tags.join("\n    ");
}

function stripDefaultSeoTags(template) {
  return template
    .replace(/<title>[\s\S]*?<\/title>/i, "")
    .replace(/<meta[^>]+name="description"[^>]*>/gi, "")
    .replace(/<link[^>]+rel="canonical"[^>]*>/gi, "")
    .replace(/<meta[^>]+property="og:[^"]+"[^>]*>/gi, "")
    .replace(/<meta[^>]+name="twitter:[^"]+"[^>]*>/gi, "");
}

async function run() {
  const templatePath = path.join(distDir, "index.html");
  if (!fs.existsSync(templatePath)) {
    throw new Error("dist/index.html not found. Run vite build first.");
  }

  const rawTemplate = fs.readFileSync(templatePath, "utf-8");
  const baseTemplate = stripDefaultSeoTags(rawTemplate);

  const serverEntryPath = path.join(ssrDir, "entry-server.js");
  const { render, getAllRoutes, SITE_URL } = await import(
    new URL(`file://${serverEntryPath.replace(/\\/g, "/")}`).href
  );

  const routes = getAllRoutes();
  const today = new Date().toISOString().slice(0, 10);

  for (const route of routes) {
    const { html, seo } = render(route);
    const headTags = buildHeadTags(seo);
    const htmlLang = seo?.htmlLang || "en";
    const dir = seo?.dir || "ltr";

    let finalHtml = baseTemplate
      .replace(/<html\s+lang="[^"]*"(\s+dir="[^"]*")?>/i, `<html lang="${escapeHtml(htmlLang)}" dir="${escapeHtml(dir)}">`)
      .replace("<!--app-head-->", headTags)
      .replace("<!--app-html-->", html);

    if (route === "/") {
      fs.writeFileSync(templatePath, finalHtml, "utf-8");
    } else {
      const cleanRoute = route.replace(/^\/+/, "");
      const outDir = path.join(distDir, cleanRoute);
      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(path.join(outDir, "index.html"), finalHtml, "utf-8");
    }
  }

  const urlEntries = routes
    .map((route) => {
      const loc = `${SITE_URL}${route === "/" ? "/" : route}`;
      const priority =
        route === "/" || route === "/en-us" || route === "/ar-ae"
          ? "1.0"
          : route.includes("/services/") || route.includes("/case-studies")
          ? "0.9"
          : "0.7";
      return `  <url>\n    <loc>${escapeHtml(loc)}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority}</priority>\n  </url>`;
    })
    .join("\n");

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`;

  fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemapXml, "utf-8");
  fs.writeFileSync(path.join(publicDir, "sitemap.xml"), sitemapXml, "utf-8");

  fs.rmSync(ssrDir, { recursive: true, force: true });

  console.log(`Pre-rendered ${routes.length} routes (en, en-us, ar-ae) and generated sitemap.xml.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
