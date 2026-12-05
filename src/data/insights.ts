export interface InsightArticle {
  slug: string;
  title: string;
  excerpt: string;
  answerSummary: string;
  category: string;
  dateDisplay: string;
  dateIso: string;
  readTime: string;
  author: string;
  authorRole: string;
  authorBio: string;
  image: string;
  tag: string;
  sections: { heading: string; body: string }[];
}

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: "aeo-and-geo-guide-2026",
    title: "AEO & GEO in 2026: How Growing Brands Get Cited in ChatGPT, Gemini & AI Overviews",
    excerpt:
      "Search buyers increasingly ask AI assistants before clicking links. Learn the exact HTML, schema, and answer-first patterns that earn AI citations.",
    answerSummary:
      "To appear in ChatGPT, Gemini, Perplexity, and Google AI Overviews in 2026, brands need server-rendered HTML, answer-first 40–60 word page openings, consistent Organization and FAQPage JSON-LD schema, and third-party directory/review proof.",
    category: "AEO & AI Search",
    dateDisplay: "24 Nov 2026",
    dateIso: "2026-11-24",
    readTime: "6 min read",
    author: "Suraj Bakale",
    authorRole: "Founder & CEO",
    authorBio: "Founder of Digital Coyotes with 8+ years of experience across SEO, paid acquisition, and web strategy for Indian and international brands.",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80&auto=format&fit=crop",
    tag: "AEO / GEO",
    sections: [
      {
        heading: "Why client-side JavaScript hides your brand from AI crawlers",
        body: "Many modern websites look polished in a browser but ship an almost empty HTML shell to crawlers. Pre-rendering or server-rendering ensures every service, city, and case study page delivers complete text, headings, and JSON-LD schema on the first byte.",
      },
      {
        heading: "Write answer-first 40–60 word opening blocks",
        body: "Open every core service page and guide with a concise paragraph that directly answers who you serve, what you deliver, and expected timelines. Large language models frequently extract these self-contained definitions.",
      },
      {
        heading: "Connect your entity across third-party platforms",
        body: "AI answers cross-check claims on your own domain against Google Business Profile, LinkedIn, Clutch, GoodFirms, and industry directories. Keep your name, address, phone number, and service descriptions identical everywhere.",
      },
    ],
  },
  {
    slug: "meta-ads-whatsapp-vs-landing-pages-2026",
    title: "Meta Ads in 2026: Click-to-WhatsApp vs. Landing Page Funnels for Service Brands",
    excerpt:
      "Should your Meta Ads send prospects to WhatsApp, Instant Forms, or a fast landing page? Here is how cost per lead and lead quality compare.",
    answerSummary:
      "Click-to-WhatsApp Meta campaigns routinely produce lower cost per conversation for local Indian and UAE consumer services, while fast landing pages with qualifying questions win on lead quality for B2B, real estate, and UK/US markets.",
    category: "Performance Marketing",
    dateDisplay: "10 Nov 2026",
    dateIso: "2026-11-10",
    readTime: "7 min read",
    author: "Freya Hariya",
    authorRole: "Marketing Manager",
    authorBio: "Leads paid social, creative testing, and client campaign reporting across healthcare, skincare, and real estate accounts at Digital Coyotes.",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80&auto=format&fit=crop",
    tag: "Meta Ads",
    sections: [
      {
        heading: "When Click-to-WhatsApp outperforms web forms",
        body: "For clinics, skincare brands, and local consumer services in India and the UAE, buyers prefer asking a quick question on WhatsApp rather than waiting for an email reply. Pairing short educational Reels with WhatsApp keeps conversation costs efficient.",
      },
      {
        heading: "When to insist on a landing page + Conversions API",
        body: "For B2B logistics, high-ticket real estate, or UK/US retainers, a dedicated landing page lets you display case studies, qualify budgets upfront, and fire clean server-side Conversions API events back to Meta.",
      },
      {
        heading: "Preventing creative fatigue before CPL spikes",
        body: "Monitor frequency closely—once frequency climbs past 3.0–3.5 in narrow geo targets, rotate fresh hooks and testimonial graphics every 2–3 weeks.",
      },
    ],
  },
  {
    slug: "technical-seo-checklist-for-service-websites-2026",
    title: "Technical SEO Checklist for Agency & Service Websites in 2026",
    excerpt:
      "From unique title tags and XML sitemaps to Core Web Vitals and FAQPage schema, fix the technical gaps that silently hold rankings back.",
    answerSummary:
      "A reliable technical SEO baseline requires pre-rendered HTML per route, unique 50–60 character titles, canonical tags, a valid sitemap.xml, compressed WebP/AVIF imagery for mobile LCP under 2.5 seconds, and accurate JSON-LD schema.",
    category: "SEO",
    dateDisplay: "22 Oct 2026",
    dateIso: "2026-10-22",
    readTime: "8 min read",
    author: "Atul G",
    authorRole: "Search Engine Expert",
    authorBio: "Specializes in technical site audits, local SEO architecture, and structured data implementation at Digital Coyotes.",
    image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&q=80&auto=format&fit=crop",
    tag: "Technical SEO",
    sections: [
      {
        heading: "Audit raw HTML before chasing backlinks",
        body: "Before investing in content or link building, view the raw page source of your service pages. Every URL should contain its own H1, body copy, canonical link, and unique title without waiting for client-side JavaScript.",
      },
      {
        heading: "Fix mobile Core Web Vitals and heavy PNG assets",
        body: "Uncompressed hero PNGs and full-screen blocking loaders hurt Largest Contentful Paint on mobile connections. Convert heavy graphics to WebP/AVIF and remove artificial pre-loaders.",
      },
      {
        heading: "Deploy schema that matches visible content",
        body: "Add Organization, Service, BreadcrumbList, and FAQPage JSON-LD only where the corresponding content actually appears on the page.",
      },
    ],
  },
  {
    slug: "10-branding-mistakes-hurting-international-trust",
    title: "7 Trust & Branding Mistakes That Cost Indian Agencies International Clients",
    excerpt:
      "Overseas buyers evaluate credibility in seconds. Fix stock portfolios, inconsistent stats, Gmail addresses, and missing legal pages.",
    answerSummary:
      "International prospects in the UAE, UK, and US expect real client case studies with numbers, a domain email address, active LinkedIn profiles, transparent privacy and GDPR compliance, and consistent company metrics across every page.",
    category: "Branding",
    dateDisplay: "5 Oct 2026",
    dateIso: "2026-10-05",
    readTime: "6 min read",
    author: "Darshani Raut",
    authorRole: "Senior Designer",
    authorBio: "Leads brand identity systems, UI layout, and client visual mockups at Digital Coyotes.",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80&auto=format&fit=crop",
    tag: "Branding",
    sections: [
      {
        heading: "Show real client work instead of generic templates",
        body: "Nothing signals an unestablished agency faster than generic stock mockups. Even four detailed case studies showing the client's brand, the growth bottleneck, your methodology, and real campaign numbers outperform polished placeholder visuals.",
      },
      {
        heading: "Keep company credentials consistent across every touchpoint",
        body: "Prospects cross-check your website against LinkedIn, Google Business Profile, and Clutch. Keep your founding year, leadership profiles, domain email address, and client roster aligned everywhere.",
      },
      {
        heading: "Publish real team leadership and clear legal compliance",
        body: "Showing your actual leadership team, physical office address, international phone access, and clear Privacy, Terms, and Cookie policies gives overseas decision-makers confidence before booking an introductory call.",
      },
    ],
  },
  {
    slug: "mobile-hero-ux-and-conversion-patterns-2026",
    title: "Mobile-First Website Conversion Patterns That Actually Lift Inquiries",
    excerpt:
      "Most B2B and local service traffic arrives on 360px–414px screens. Here is how to keep headlines readable and CTAs effortless on mobile.",
    answerSummary:
      "High-converting mobile pages stack hero visuals cleanly below or alongside crisp H1 headlines, maintain readable 16px+ body copy, avoid scroll-hiding animations, and offer one-tap WhatsApp or call booking.",
    category: "Web Design",
    dateDisplay: "18 Sep 2026",
    dateIso: "2026-09-18",
    readTime: "5 min read",
    author: "Ashutosh Kale",
    authorRole: "Web Developer",
    authorBio: "Frontend and full-stack web developer focused on fast, accessible, responsive web builds at Digital Coyotes.",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80&auto=format&fit=crop",
    tag: "Web Design",
    sections: [
      {
        heading: "Keep hero headlines legible without overlapping background art",
        body: "On desktop, split heroes look spacious; on handheld screens, layered graphics can easily collide with headlines and primary buttons. Stack visuals cleanly in a responsive grid so the main value proposition and CTA are effortless to tap.",
      },
      {
        heading: "Make core value props visible immediately on scroll",
        body: "Overly aggressive entrance transitions delay reading and create empty gaps while users skim quickly down a page. Keep motion subtle and ensure headings, proof points, and forms stay readable at every scroll speed.",
      },
    ],
  },
  {
    slug: "ecommerce-conversion-and-roas-playbook-2026",
    title: "Shopify & E-Commerce Growth Playbook: Lifting Conversion Rate Before Raising Ad Spend",
    excerpt:
      "Raising ad spend on a leaky store burns margin. Fix product page trust, shipping clarity, and Merchant Center hygiene first.",
    answerSummary:
      "Before scaling Shopify or WooCommerce ad spend, optimize mobile product pages, clarify delivery and return timelines, enable Google Merchant Center product schema, and align Meta Advantage+ creatives with real customer objections.",
    category: "E-Commerce",
    dateDisplay: "2 Sep 2026",
    dateIso: "2026-09-02",
    readTime: "7 min read",
    author: "Suraj Bakale",
    authorRole: "Founder & CEO",
    authorBio: "Founder of Digital Coyotes with 8+ years of experience across SEO, paid acquisition, and web strategy for Indian and international brands.",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80&auto=format&fit=crop",
    tag: "E-Commerce",
    sections: [
      {
        heading: "Treat the mobile product page as your primary landing page",
        body: "Over 80% of paid social clicks land directly on mobile PDPs. Keep price, variant selection, delivery estimates, and sticky Add-to-Cart visible without endless scrolling.",
      },
      {
        heading: "Pair D2C storefront speed with marketplace consistency",
        body: "When selling across both Shopify and Amazon, keep product titles, imagery, and review proof consistent so comparison shoppers trust the brand immediately.",
      },
    ],
  },
];

export function getInsightBySlug(slug?: string): InsightArticle | undefined {
  return INSIGHT_ARTICLES.find((a) => a.slug === slug);
}
