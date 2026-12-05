export interface ServiceFaq {
  q: string;
  a: string;
}

export interface ServiceItem {
  slug: string;
  navName: string;
  title: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  shortDesc: string;
  answerFirst: string;
  heroImage: string;
  heroAlt: string;
  timelineGuide: string;
  deliverables: string[];
  process: { step: string; title: string; desc: string }[];
  benefits: string[];
  faqs: ServiceFaq[];
  technologies?: string[];
  platforms?: { category: string; items: string[] }[];
}

export const CORE_SERVICES: ServiceItem[] = [
  {
    slug: "seo",
    navName: "SEO",
    title: "Search Engine Optimization (SEO)",
    h1: "SEO Agency That Turns High-Intent Search Into Qualified Pipeline",
    metaTitle: "SEO Services for India, UAE, UK & US Brands | Digital Coyotes",
    metaDescription:
      "Technical SEO, local SEO, and high-intent content strategies by Digital Coyotes. Transparent deliverables, schema markup, and measurable organic pipeline.",
    shortDesc:
      "Technical SEO, keyword architecture, local map rankings, and authority content built for long-term organic growth.",
    answerFirst:
      "Digital Coyotes delivers technical SEO, on-page optimization, local Google Business Profile growth, and authority link building for brands across India, UAE, UK, and US—backed by monthly keyword, traffic, and conversion reporting.",
    heroImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&q=80&auto=format&fit=crop",
    heroAlt: "Search performance analytics and organic ranking growth dashboard",
    timelineGuide: "Technical fixes in Weeks 1–3; compounding ranking gains in 3–6 months",
    deliverables: [
      "Full technical SEO audit, Core Web Vitals & crawl cleanup",
      "Commercial keyword mapping & service/city landing page briefs",
      "On-page optimization (H1s, meta tags, internal linking, image alt)",
      "JSON-LD structured data (Organization, Service, FAQPage, Breadcrumb)",
      "Local SEO & Google Business Profile optimization",
      "Digital PR, citation consistency & authoritative backlinks",
    ],
    process: [
      { step: "01", title: "Discover & Audit", desc: "Crawl your site, benchmark competitors, and map commercial-intent search gaps." },
      { step: "02", title: "Strategy & Architecture", desc: "Prioritize high-ROI landing pages, schema markup, and editorial clusters." },
      { step: "03", title: "Launch & Optimize", desc: "Ship technical fixes, metadata, internal links, and authoritative content." },
      { step: "04", title: "Measure & Scale", desc: "Track rankings, Search Console clicks, and organic leads every month." },
    ],
    benefits: [
      "Capture buyers actively searching for your products and services",
      "Build compounding traffic without rising per-click ad costs",
      "Clean HTML & schema architecture that search engines trust",
      "Clear monthly reporting tied to leads, calls, and revenue",
    ],
    faqs: [
      {
        q: "How long does SEO take to generate leads?",
        a: "Technical fixes and local Google Business Profile optimizations can lift impressions within 4–6 weeks, while competitive national and international organic rankings typically compound meaningfully over 3–6 months.",
      },
      {
        q: "What is included in a monthly SEO retainer?",
        a: "Every retainer covers technical monitoring, on-page updates, schema markup, content briefs/articles, link building or digital PR, and a monthly performance report.",
      },
      {
        q: "Do you handle local SEO for multi-city Indian and UAE businesses?",
        a: "Yes. We build unique, localized service-area landing pages and optimize Google Business Profiles across Indian metros, tier-2 cities, and UAE markets.",
      },
      {
        q: "Can you work alongside our internal dev or content team?",
        a: "Yes. We can either implement changes directly in your codebase/CMS or deliver developer-ready tickets and content briefs.",
      },
    ],
  },
  {
    slug: "aeo-geo",
    navName: "AEO & GEO (AI Search)",
    title: "AEO & GEO (AI Search Optimization)",
    h1: "AEO & GEO: Make Your Brand the Recommended Answer in AI Search",
    metaTitle: "AEO & GEO Services (AI Search Optimization) | Digital Coyotes",
    metaDescription:
      "Rank and get cited inside ChatGPT, Google AI Overviews, Gemini, and Perplexity with Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO).",
    shortDesc:
      "Answer-first content, entity consistency, schema, and AI-crawler readiness so ChatGPT, Gemini, and Perplexity cite your brand.",
    answerFirst:
      "Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) structure your website, schema, third-party citations, and answer-first content so AI platforms like ChatGPT, Google AI Overviews, Gemini, and Perplexity accurately recommend your brand.",
    heroImage: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=1000&q=80&auto=format&fit=crop",
    heroAlt: "Abstract neural network visualization for AI answer engine optimization",
    timelineGuide: "Entity & schema foundations in 30 days; AI citation tracking monthly",
    deliverables: [
      "AI search visibility audit across ChatGPT, Perplexity, Gemini & AI Overviews",
      "Answer-first 40–60 word opening blocks on key service and FAQ pages",
      "Deep JSON-LD entity graph (Organization, Service, FAQPage, Person)",
      "robots.txt AI crawler audit & llms.txt structured brand summary",
      "Cross-web entity consistency (Clutch, GoodFirms, LinkedIn, GBP)",
      "Original data & benchmark content designed for AI citations",
    ],
    process: [
      { step: "01", title: "AI Share-of-Voice Audit", desc: "Test buyer prompts across leading LLMs to see who gets cited and why." },
      { step: "02", title: "Entity & Schema Setup", desc: "Align your brand facts, author credentials, and structured JSON-LD." },
      { step: "03", title: "Answer-First Content", desc: "Restructure service, FAQ, and benchmark pages for direct citation." },
      { step: "04", title: "Off-Site Authority & Tracking", desc: "Grow third-party mentions and monitor AI referral traffic monthly." },
    ],
    benefits: [
      "Capture zero-click and high-intent AI-assisted buyer journeys",
      "Strengthen E-E-A-T signals that lift both Google SEO and AI answers",
      "Protect brand accuracy when prospects ask AI tools about your company",
      "Early-mover advantage in B2B, healthcare, real estate, and SaaS categories",
    ],
    faqs: [
      {
        q: "What is the difference between SEO, AEO, and GEO?",
        a: "SEO optimizes pages for search engine rankings; AEO focuses on concise direct answers and FAQ schema for featured snippets and voice/AI answers; GEO improves how generative AI models synthesize and cite your brand across the web.",
      },
      {
        q: "Should we block or allow AI bots in robots.txt?",
        a: "If you want your brand recommended in ChatGPT Search, Perplexity, and Google AI Overviews, crawlers like GPTBot, OAI-SearchBot, PerplexityBot, and Google-Extended should be allowed and guided with clean HTML and llms.txt.",
      },
      {
        q: "How do you measure AEO/GEO success?",
        a: "We track prompt-level brand mention share across AI assistants, referral sessions from AI platforms in GA4, and featured snippet / AI Overview appearances.",
      },
      {
        q: "Does AEO replace traditional SEO?",
        a: "No—AEO and GEO build on clean technical SEO, crawlable HTML, and strong backlinks/citations.",
      },
    ],
  },
  {
    slug: "meta-ads",
    navName: "Meta Ads",
    title: "Meta Ads (Facebook & Instagram)",
    h1: "Meta Ads That Drive Qualified Leads & Profitable D2C ROAS",
    metaTitle: "Meta Ads Agency (Facebook & Instagram Ads) | Digital Coyotes",
    metaDescription:
      "Full-funnel Meta Ads management with creative testing, Meta Pixel + Conversions API tracking, and transparent CPL/ROAS optimization.",
    shortDesc:
      "Scroll-stopping reels, static ad testing, WhatsApp/lead funnels, and Conversions API tracking built to lower CPL and scale ROAS.",
    answerFirst:
      "Digital Coyotes manages full-funnel Facebook and Instagram advertising—combining creative hooks, Meta Pixel and Conversions API setup, and disciplined budget pacing—to lower cost per lead and scale e-commerce ROAS across India, UAE, UK, and US.",
    heroImage: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1000&q=80&auto=format&fit=crop",
    heroAlt: "Video editing suite and creative production setup for paid social ads",
    timelineGuide: "Creative & pixel setup in 7–10 days; optimization sprints weekly",
    deliverables: [
      "Ad account structure, Meta Pixel & Conversions API (CAPI) verification",
      "Static, carousel, and short-form video ad creative direction & copy",
      "Lead-gen, Click-to-WhatsApp, and D2C purchase funnel testing",
      "Audience & lookalike segmentation with frequency control",
      "Landing page alignment & conversion rate recommendations",
      "Weekly CPL, CPA, and ROAS reporting",
    ],
    process: [
      { step: "01", title: "Funnel & Tracking Audit", desc: "Verify Pixel/CAPI events and benchmark historical CPL and creative fatigue." },
      { step: "02", title: "Creative & Offer Matrix", desc: "Build 3–5 distinct messaging angles tailored to buyer objections." },
      { step: "03", title: "Launch & Split-Test", desc: "Test hooks, formats, and Lead vs. WhatsApp vs. Landing Page destinations." },
      { step: "04", title: "Scale Winners", desc: "Shift spend to top-converting creatives and refresh angles proactively." },
    ],
    benefits: [
      "Predictable daily lead flow via Lead Forms, WhatsApp, or landing pages",
      "Creative-first testing that stops ad fatigue before CPL spikes",
      "Clean server-side tracking with Conversions API",
      "Honest feedback when your offer or landing page needs tuning",
    ],
    faqs: [
      {
        q: "How do you structure Meta Ads testing and ad spend?",
        a: "We recommend ad spend based on your target market, average order value, and conversion goal rather than rigid minimums—isolating creative hooks first so winning angles scale cleanly without wasted impressions.",
      },
      {
        q: "Do you design the ad creatives and write copy?",
        a: "Yes. Our design and content team produces static ads, carousels, and edited short-form video creatives alongside ad copy.",
      },
      {
        q: "WhatsApp ads vs. landing page forms—which converts better?",
        a: "Service businesses in India and UAE often see lower cost per conversation with Click-to-WhatsApp, while higher-ticket B2B or international buyers convert better on fast landing pages with qualifying questions. We test both.",
      },
    ],
    platforms: [
      { category: "Meta Ecosystem", items: ["Instagram Reels & Stories", "Facebook Feed", "Click-to-WhatsApp Ads", "Meta Advantage+ Shopping"] },
    ],
  },
  {
    slug: "google-ads",
    navName: "Google Ads",
    title: "Google Ads & Search Performance",
    h1: "Google Ads Built Around Buyer Intent, Not Wasted Clicks",
    metaTitle: "Google Ads & PPC Management Agency | Digital Coyotes",
    metaDescription:
      "High-intent Google Search, Shopping, YouTube, and Performance Max management with strict negative keyword hygiene and conversion tracking.",
    shortDesc:
      "Search, Shopping, and Performance Max campaigns with tight keyword intent, negative lists, and landing page conversion tracking.",
    answerFirst:
      "Digital Coyotes builds and manages high-intent Google Search, Google Shopping, and Performance Max campaigns with GA4 conversion tracking, negative keyword discipline, and dedicated landing pages so your budget captures ready-to-buy prospects.",
    heroImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&q=80&auto=format&fit=crop",
    heroAlt: "Live PPC conversion tracking and search campaign telemetry charts",
    timelineGuide: "Account build & tracking live within 7–10 business days",
    deliverables: [
      "High-intent keyword research & negative keyword architecture",
      "Google Search, Display, YouTube & Shopping / PMax campaigns",
      "GA4, Google Tag Manager & Enhanced Conversions setup",
      "Responsive Search Ad (RSA) copywriting & asset extensions",
      "Dedicated PPC landing page recommendations",
      "Bi-weekly search-term pruning & ROAS/CPA reporting",
    ],
    process: [
      { step: "01", title: "Intent & Margin Mapping", desc: "Identify profitable keywords, geo targets, and competitor bids." },
      { step: "02", title: "Tracking & Build", desc: "Configure GTM/GA4 form, call, and purchase conversions accurately." },
      { step: "03", title: "Launch & Search-Term Hygiene", desc: "Add daily negative keywords to block irrelevant clicks early." },
      { step: "04", title: "Bid & Landing Optimization", desc: "Refine ad rank, Quality Score, and page conversion rate." },
    ],
    benefits: [
      "Appear at the top of Google the moment prospects search your service",
      "Zero wasted spend on irrelevant broad searches",
      "Verified phone call, form, and e-commerce conversion tracking",
      "Seamless alignment between ad copy and landing page messaging",
    ],
    faqs: [
      {
        q: "How do you prevent wasted spend on irrelevant searches?",
        a: "We use tight phrase/exact match ad groups for core commercial terms, pre-load industry negative keyword lists, and audit search term reports every week.",
      },
      {
        q: "Can you manage Google Ads for UAE, UK, and US campaigns from India?",
        a: "Yes. We manage multi-currency campaigns across INR, AED, GBP, and USD with geo-targeted ad scheduling and localized landing pages.",
      },
      {
        q: "Do we own our Google Ads account?",
        a: "Always. Your campaigns run inside your own Google Ads account with full admin ownership and billing transparency.",
      },
    ],
    platforms: [
      { category: "Google Channels", items: ["Google Search Ads", "Google Shopping", "Performance Max", "YouTube In-Stream", "Display Remarketing"] },
    ],
  },
  {
    slug: "website-design",
    navName: "Website Design & Development",
    title: "Website Design & Development",
    h1: "Fast, Conversion-Focused Websites Engineered to Rank & Sell",
    metaTitle: "Website Design & Development Agency | Digital Coyotes",
    metaDescription:
      "Custom corporate websites, landing systems, WordPress, React, and Webflow builds with mobile-first UX, Core Web Vitals speed, and technical SEO.",
    shortDesc:
      "Mobile-first UI/UX, clean code, fast Core Web Vitals, and built-in SEO structure for service businesses and B2B brands.",
    answerFirst:
      "Digital Coyotes designs and develops fast, mobile-first corporate websites and landing pages on React, Next.js, WordPress, and Webflow—shipping with technical SEO, schema markup, analytics, and conversion tracking.",
    heroImage: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1000&q=80&auto=format&fit=crop",
    heroAlt: "UI component wireframe and responsive typography system for conversion websites",
    timelineGuide: "3–5 weeks from wireframe sign-off to production launch",
    deliverables: [
      "UX wireframes & custom Figma UI design system",
      "Responsive mobile-first build (tested 360px to desktop)",
      "Technical SEO setup (titles, metas, sitemap, schema, clean URLs)",
      "Core Web Vitals optimization (WebP/AVIF, lazy loading, <2.5s LCP target)",
      "GA4, Meta Pixel, WhatsApp & CRM/form integrations",
      "Post-launch QA, training & maintenance support",
    ],
    process: [
      { step: "01", title: "Discovery & Sitemap", desc: "Define buyer journeys, required pages, and conversion goals." },
      { step: "02", title: "Wireframe & UI Design", desc: "Design high-clarity layouts with real content and mobile checks." },
      { step: "03", title: "Development & SEO", desc: "Build clean, accessible code with schema and speed optimization." },
      { step: "04", title: "QA & Launch", desc: "Verify forms, mobile responsiveness, analytics, and Search Console." },
    ],
    benefits: [
      "400+ web builds delivered across healthcare, real estate, logistics, and D2C",
      "Built for international credibility and mobile conversion",
      "SEO-ready HTML and structured data from day one",
      "Easy-to-update CMS options or high-speed modern React stacks",
    ],
    faqs: [
      {
        q: "Which platforms do you build websites on?",
        a: "We build on WordPress, Shopify, React/Next.js, and custom PHP/HTML depending on your editing workflow, scale, and performance requirements.",
      },
      {
        q: "Will my new website be SEO-friendly and mobile-responsive?",
        a: "Yes. Every site is tested across mobile viewports (360px–414px+) and ships with unique page titles, meta descriptions, clean URLs, XML sitemap, and schema markup.",
      },
      {
        q: "Do you handle copywriting and visual assets?",
        a: "Yes. We help structure conversion-focused copy, source or design UI mockups, and optimize all media for fast loading.",
      },
    ],
    technologies: ["React", "Next.js", "WordPress", "Shopify", "Tailwind CSS", "TypeScript", "PHP"],
  },
  {
    slug: "ecommerce",
    navName: "E-Commerce & Shopify",
    title: "Shopify, WooCommerce & Seller Platforms",
    h1: "High-Converting E-Commerce Stores & Marketplace Growth",
    metaTitle: "Shopify, WooCommerce & E-Commerce Agency | Digital Coyotes",
    metaDescription:
      "Shopify and WooCommerce store development, CRO, product page optimization, and Amazon/marketplace ads to scale online orders.",
    shortDesc:
      "Shopify & WooCommerce storefronts, checkout CRO, and marketplace listing & ad optimization built to increase AOV and conversion rate.",
    answerFirst:
      "Digital Coyotes builds and scales Shopify, WooCommerce, and marketplace stores (including Amazon)—combining fast mobile product pages, checkout CRO, payment/shipping integrations, and paid acquisition to grow online revenue.",
    heroImage: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1000&q=80&auto=format&fit=crop",
    heroAlt: "Modern online checkout flow and digital commerce payment experience",
    timelineGuide: "Store launch in 3–6 weeks depending on SKU count & integrations",
    deliverables: [
      "Shopify / WooCommerce custom storefront design & theme setup",
      "Collection architecture, filters, and high-converting PDP layouts",
      "Payment gateways (Razorpay, Stripe, PayTabs) & shipping integrations",
      "E-commerce SEO, product schema & Google Merchant Center feed",
      "Amazon / marketplace listing optimization & Sponsored Ads",
      "Cart recovery, WhatsApp automation & analytics tracking",
    ],
    process: [
      { step: "01", title: "Catalog & Funnel Audit", desc: "Map SKU structure, margins, shipping rules, and buyer friction." },
      { step: "02", title: "Storefront UX", desc: "Design mobile-first collection and product pages built for trust." },
      { step: "03", title: "Build & Integrations", desc: "Configure checkout, pixels, Merchant Center, and retention flows." },
      { step: "04", title: "CRO & Paid Scale", desc: "Continuously lift conversion rate and average order value." },
    ],
    benefits: [
      "Mobile checkout flows engineered to reduce cart abandonment",
      "Clean product schema and Merchant Center readiness",
      "Unified creative + store + paid ads execution under one roof",
      "Built to scale across India (COD/UPI) and global currencies",
    ],
    faqs: [
      {
        q: "Should we choose Shopify or WooCommerce?",
        a: "Shopify is ideal for fast D2C scaling, reliable hosting, and international multi-currency checkouts; WooCommerce suits content-heavy WordPress sites or custom checkout workflows. We recommend based on your catalog and team.",
      },
      {
        q: "Can you optimize our existing Shopify store without a full rebuild?",
        a: "Yes. We frequently run speed optimization, product page redesigns, and checkout CRO sprints on live Shopify stores.",
      },
      {
        q: "Do you also manage Amazon and marketplace seller accounts?",
        a: "Yes. We support A+ listing optimization, keyword research, and marketplace advertising alongside D2C stores.",
      },
    ],
    technologies: ["Shopify", "WooCommerce", "WordPress", "Google Merchant Center", "Amazon Ads", "Razorpay / Stripe"],
  },
  {
    slug: "branding",
    navName: "Branding & Identity",
    title: "Brand Identity & Creative Systems",
    h1: "Distinctive Brand Identities Built to Earn Instant Trust",
    metaTitle: "Branding & Visual Identity Design Agency | Digital Coyotes",
    metaDescription:
      "Logo design, visual identity systems, brand guidelines, packaging, and positioning for startups and growing brands.",
    shortDesc:
      "Positioning, logo systems, typography, colour palettes, packaging, and brand guidelines that look credible in every market.",
    answerFirst:
      "Digital Coyotes crafts cohesive brand identities—from positioning and logo systems to typography, packaging, and digital brand guidelines—backed by 60+ brand identity deliveries across healthcare, fashion, food, finance, and technology.",
    heroImage: "https://images.unsplash.com/photo-1481887328591-3e277f9473dc?w=1000&q=80&auto=format&fit=crop",
    heroAlt: "Editorial brand identity moodboard, typography specimens, and tactile palette",
    timelineGuide: "2–4 weeks from brand discovery to final guidelines kit",
    deliverables: [
      "Brand positioning, messaging pillars & tone-of-voice guide",
      "Primary logo, monogram, and responsive mark suite",
      "Colour system, typography hierarchy & visual rules",
      "Social media templates, pitch deck & stationery assets",
      "Packaging & print-ready collateral (when applicable)",
      "Comprehensive Brand Guidelines PDF + source vector files",
    ],
    process: [
      { step: "01", title: "Brand Discovery", desc: "Audit market competitors, audience expectations, and brand voice." },
      { step: "02", title: "Creative Direction", desc: "Present moodboards and strategic visual territories." },
      { step: "03", title: "Identity Design", desc: "Craft logo suite, typography, colour system, and real-world mockups." },
      { step: "04", title: "System Handover", desc: "Deliver complete vector assets, templates, and brand book." },
    ],
    benefits: [
      "Look credible to international buyers, partners, and investors",
      "Consistent visual system across web, social, ads, and print",
      "60+ brand identities designed across diverse industries",
      "Ready-to-use templates so your team ships on-brand assets fast",
    ],
    faqs: [
      {
        q: "What files do we receive at the end of a branding project?",
        a: "You receive editable vector files (AI, EPS, SVG), web-ready PNGs, font/colour specifications, social templates, and a complete Brand Guidelines PDF.",
      },
      {
        q: "Can you refresh an existing brand without losing recognition?",
        a: "Yes. We frequently modernize legacy logos, tighten colour and typography rules, and upgrade collateral while keeping brand equity intact.",
      },
      {
        q: "Do you handle packaging design as well?",
        a: "Yes—especially for F&B, skincare, and D2C retail brands.",
      },
    ],
  },
  {
    slug: "social-media",
    navName: "Social Media & Content",
    title: "Social Media & Content Production",
    h1: "Social Media & Short-Form Content That Builds Demand",
    metaTitle: "Social Media Marketing & Content Production | Digital Coyotes",
    metaDescription:
      "Instagram, LinkedIn, Reels, short-form video production, and editorial calendars designed for brand authority and inbound inquiries.",
    shortDesc:
      "Content calendars, Reels & short-form video production, LinkedIn executive presence, and creator collaborations.",
    answerFirst:
      "Digital Coyotes manages end-to-end social media marketing and content production—spanning monthly content calendars, Instagram Reels, LinkedIn B2B authority, photography/video editing, and influencer partnerships for 50+ managed brand accounts.",
    heroImage: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1000&q=80&auto=format&fit=crop",
    heroAlt: "Mirrorless camera production setup for social media storytelling",
    timelineGuide: "Strategy & first 30-day calendar ready in 7–10 days",
    deliverables: [
      "Monthly content strategy & platform-specific editorial calendar",
      "Instagram Reels, YouTube Shorts & short-form video editing",
      "Static carousels, brand storytelling & copywriting",
      "B2B LinkedIn company & founder content support",
      "Creator & influencer outreach coordination",
      "Monthly reach, engagement & profile-action analytics",
    ],
    process: [
      { step: "01", title: "Channel & Audience Audit", desc: "Review current engagement, competitor formats, and content pillars." },
      { step: "02", title: "Monthly Calendar", desc: "Plan hooks, scripts, shoots, and campaign tie-ins in advance." },
      { step: "03", title: "Produce & Publish", desc: "Design, edit, caption, and schedule consistently on brand." },
      { step: "04", title: "Review & Iterate", desc: "Double down on top-performing formats and conversion hooks." },
    ],
    benefits: [
      "Consistent, credible brand presence across Instagram and LinkedIn",
      "50+ social media accounts managed across B2C and B2B categories",
      "Content built to feed both organic discovery and paid ad testing",
      "Clear monthly reporting beyond vanity likes",
    ],
    faqs: [
      {
        q: "Do you handle both Instagram/consumer brands and LinkedIn B2B?",
        a: "Yes. For B2C/D2C brands we focus heavily on Reels, carousels, and creator collabs; for B2B and international buyers we prioritize LinkedIn authority and case-study storytelling.",
      },
      {
        q: "Can we shoot raw clips ourselves and have your team edit and manage?",
        a: "Yes. Many Indian and overseas clients record short founder/product clips using our shot lists, and our Mumbai production team handles scripting, editing, motion graphics, and publishing.",
      },
      {
        q: "How far in advance do we approve content?",
        a: "We share monthly content calendars and batch previews ahead of publishing so your team always has full sign-off.",
      },
    ],
  },
  {
    slug: "digital-360",
    navName: "Digital 360",
    title: "Digital 360 Full-Funnel Retainer",
    h1: "Digital 360: Your Whole Marketing Team in One Retainer",
    metaTitle: "Digital 360 Full-Funnel Marketing Retainer | Digital Coyotes",
    metaDescription: "Get SEO, AI Search (AEO), Meta & Google Ads, social content, email retention, and continuous website optimization under one coordinated retainer.",
    shortDesc: "Your whole marketing team in one retainer—combining SEO & AI Search, PPC, social media, email marketing, and landing page CRO.",
    answerFirst: "Digital 360 gives growing brands a complete cross-functional marketing pod—strategy, SEO & AI search, Meta & Google Ads, social content, email automation, and continuous website CRO—working as one coordinated team.",
    heroImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1000&q=80&auto=format&fit=crop",
    heroAlt: "Cross-functional growth marketing pod collaborating around strategy whiteboard",
    timelineGuide: "Full-stack onboarding & roadmap in 10 business days",
    deliverables: [
      "Dedicated strategist, designer, web developer & paid media lead",
      "Technical SEO, AEO/GEO & monthly commercial content velocity",
      "Full-funnel Meta Ads + Google Search/Shopping management",
      "Social media calendar, Reels editing & creative testing",
      "Email lifecycle flows & conversion rate optimization (CRO)",
      "Unified weekly/monthly pipeline & ROI dashboard",
    ],
    process: [
      { step: "01", title: "Full-Funnel Audit", desc: "Audit site UX, search rankings, ad accounts, and email retention together." },
      { step: "02", title: "90-Day Growth Roadmap", desc: "Sequence fast-win PPC & CRO fixes alongside compounding SEO." },
      { step: "03", title: "Coordinated Sprints", desc: "Design, dev, content, and ads ship together with zero vendor handoff delays." },
      { step: "04", title: "Compound & Scale", desc: "Reallocate effort monthly toward the highest-ROI acquisition channels." },
    ],
    benefits: [
      "One coordinated team instead of juggling 4 separate agencies or freelancers",
      "Faster experimentation when creative, landing pages, and ads share one desk",
      "Predictable sprint cadence with transparent pipeline attribution",
      "Ideal for scale-ups, D2C brands, clinics, and B2B growth teams",
    ],
    faqs: [
      {
        q: "Who is Digital 360 best suited for?",
        a: "Businesses that want SEO, paid ads, content, email, and web conversion optimization moving in sync without hiring a 4-person internal marketing department.",
      },
      {
        q: "Are ad spend budgets included in the Digital 360 retainer?",
        a: "Ad spend is billed directly to your Meta and Google Ads accounts; the retainer covers full strategy, creative, web CRO, and campaign management.",
      },
      {
        q: "Can we adjust the channel mix each quarter?",
        a: "Yes. Every 90 days we shift hours between web builds, SEO, paid creative, or email based on where ROI is strongest.",
      },
    ],
  },
  {
    slug: "email-marketing",
    navName: "Email Marketing",
    title: "Email Marketing & Lifecycle Retention",
    h1: "Email Marketing Campaigns That Bring Customers Back",
    metaTitle: "Email Marketing & Lifecycle Automation Agency | Digital Coyotes",
    metaDescription: "Turn one-time buyers and leads into repeat revenue with automated welcome flows, cart recovery, newsletters, and segmentation.",
    shortDesc: "Automated welcome series, abandoned-cart recovery, segmentation, and high-converting retention campaigns that lift customer LTV.",
    answerFirst: "Digital Coyotes designs, writes, and automates high-converting email marketing programs—covering Klaviyo, Mailchimp, and HubSpot welcome flows, abandoned-cart recovery, B2B lead nurture, and segmented promotional campaigns that bring customers back.",
    heroImage: "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=1000&q=80&auto=format&fit=crop",
    heroAlt: "Lifecycle email design layout and segmented CRM automation workspace",
    timelineGuide: "Core automated flows live within 14 days",
    deliverables: [
      "Email deliverability audit (SPF, DKIM, DMARC & list hygiene)",
      "Welcome, abandoned-cart, post-purchase & win-back automations",
      "B2B lead nurture sequences & webinar/consultation reminders",
      "Branded responsive HTML email templates & copywriting",
      "Audience segmentation & A/B subject-line testing",
      "Monthly revenue attribution, open, click & unsubscribe reporting",
    ],
    process: [
      { step: "01", title: "List & Deliverability Audit", desc: "Clean inactive contacts and verify domain authentication so emails land in Primary." },
      { step: "02", title: "Flow Architecture", desc: "Map automated triggers for signups, carts, inquiries, and lapsed buyers." },
      { step: "03", title: "Design & Copy", desc: "Build scannable mobile-first templates with clear CTAs and brand voice." },
      { step: "04", title: "Test & Attribute", desc: "Optimize send timing, segments, and revenue per recipient monthly." },
    ],
    benefits: [
      "Generate repeat eCommerce revenue without paying Meta or Google twice",
      "Capture and warm up B2B leads who aren't ready to buy on day one",
      "Stronger inbox placement with proper SPF/DKIM/DMARC setup",
      "Clean alignment with your Shopify, WooCommerce, or CRM data",
    ],
    faqs: [
      {
        q: "Which email platforms do you work with?",
        a: "We build and manage programs in Klaviyo, Mailchimp, HubSpot, Brevo, and Omnisend.",
      },
      {
        q: "Can you fix low open rates or emails landing in Spam/Promotions?",
        a: "Yes. We start every engagement with SPF/DKIM/DMARC alignment, list cleaning, and engagement-based segmentation.",
      },
      {
        q: "Do you handle both D2C flows and B2B lead nurturing?",
        a: "Yes—cart/browse recovery and repeat-order campaigns for eCommerce, plus multi-step consultation nurture sequences for B2B and clinics.",
      },
    ],
    technologies: ["Klaviyo", "Mailchimp", "HubSpot", "Brevo", "Shopify Email"],
  },
];

// Map legacy slugs from the previous site to clean core services so existing links never 404
export const LEGACY_SERVICE_REDIRECTS: Record<string, string> = {
  "branding-and-identity": "branding",
  "digital-marketing": "seo",
  "web-design-development": "website-design",
  "social-google-ads": "meta-ads",
  "ecommerce-solutions": "ecommerce",
  "influencer-marketing": "social-media",
  "creative-content-production": "social-media",
  "content-creation": "social-media",
  "ux-ui-design": "website-design",
  "generative-ai": "aeo-geo",
  "ai-development": "aeo-geo",
  "mobile-app-development": "website-design",
  "machine-learning": "aeo-geo",
  "data-analytics": "google-ads",
  "web3-development": "website-design",
  "digital-transformation": "digital-360",
  "video-production": "social-media",
  "public-relations": "branding",
  "dynamic-e-commerce-platform": "ecommerce",
  "innovative-identity-design": "branding",
  "dynamic-digital-campaign": "meta-ads",
  "impactful-content-creation": "social-media",
  "visionary-growth-strategy": "digital-360",
  "interactive-website-redesign": "website-design",
};

export function getServiceBySlug(slug?: string): { service: ServiceItem | null; canonicalSlug: string | null; isLegacy: boolean } {
  if (!slug) return { service: null, canonicalSlug: null, isLegacy: false };
  const direct = CORE_SERVICES.find((s) => s.slug === slug);
  if (direct) return { service: direct, canonicalSlug: direct.slug, isLegacy: false };
  const mappedSlug = LEGACY_SERVICE_REDIRECTS[slug];
  if (mappedSlug) {
    const mapped = CORE_SERVICES.find((s) => s.slug === mappedSlug) || null;
    return { service: mapped, canonicalSlug: mappedSlug, isLegacy: true };
  }
  return { service: null, canonicalSlug: null, isLegacy: false };
}
