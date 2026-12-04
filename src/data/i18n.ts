export type Locale = "en" | "en-us" | "ar-ae";

export const LOCALES: { code: Locale; label: string; short: string; htmlLang: string; dir: "ltr" | "rtl"; prefix: string }[] = [
  { code: "en", label: "English (Global)", short: "EN", htmlLang: "en", dir: "ltr", prefix: "" },
  { code: "en-us", label: "English (US)", short: "US", htmlLang: "en-US", dir: "ltr", prefix: "/en-us" },
  { code: "ar-ae", label: "العربية (دبي)", short: "دبي", htmlLang: "ar-AE", dir: "rtl", prefix: "/ar-ae" },
];

export interface LocalizedDictionary {
  nav: {
    home: string;
    about: string;
    services: string;
    industries: string;
    caseStudies: string;
    clients: string;
    insights: string;
    contact: string;
    bookCall: string;
    languageLabel: string;
  };
  hero: {
    announcement: string;
    announcementCta: string;
    badge: string;
    h1Start: string;
    h1Highlight: string;
    h1End: string;
    subline: string;
    primaryCta: string;
    secondaryCta: string;
    showreelEyebrow: string;
    showreelCaption: string;
    seoTitle: string;
    seoDescription: string;
  };
  proof: {
    projectsLabel: string;
    clientsLabel: string;
    expertiseLabel: string;
    ratingLabel: string;
    trustedBy: string;
    viewAllClients: string;
  };
  sections: {
    caseStudiesEyebrow: string;
    caseStudiesTitle: string;
    caseStudiesHighlight: string;
    viewAllCaseStudies: string;
    readCaseStudy: string;
    servicesEyebrow: string;
    servicesTitle: string;
    servicesHighlight: string;
    servicesSub: string;
    industriesEyebrow: string;
    industriesTitle: string;
    industriesHighlight: string;
    industriesClientsPrefix: string;
    marketsEyebrow: string;
    marketsTitle: string;
    marketsHighlight: string;
    processEyebrow: string;
    processTitle: string;
    processHighlight: string;
    testimonialsEyebrow: string;
    testimonialsTitle: string;
    testimonialsHighlight: string;
    exploreCaseStudies: string;
    caseStudyLink: string;
    faqEyebrow: string;
    faqTitle: string;
    faqHighlight: string;
    auditTitle: string;
    auditSub: string;
    auditCta: string;
  };
  processSteps: { step: string; title: string; desc: string }[];
  faqs: { q: string; a: string }[];
  serviceNames: Record<string, { name: string; desc: string; price: string }>;
  footer: {
    eyebrow: string;
    headingStart: string;
    headingHighlight: string;
    sub: string;
    primaryCta: string;
    secondaryCta: string;
    tagline: string;
    companyHeading: string;
    servicesHeading: string;
    contactHeading: string;
    founderLinkedIn: string;
    rights: string;
    privacy: string;
    terms: string;
    cookies: string;
    cookieSettings: string;
  };
  mobileBar: {
    call: string;
    whatsapp: string;
    bookCall: string;
  };
  cookieBanner: {
    title: string;
    body: string;
    acceptAll: string;
    essentialOnly: string;
  };
  contact: {
    label: string;
    title: string;
    highlight: string;
    description: string;
    cta: string;
    secondaryCta: string;
    formTitle: string;
    whatsappLead: string;
    nameLabel: string;
    emailLabel: string;
    phoneLabel: string;
    websiteLabel: string;
    serviceLabel: string;
    budgetLabel: string;
    goalsLabel: string;
    submit: string;
    directChannels: string;
    hoursTitle: string;
    hoursBody: string;
    officeTitle: string;
    seoTitle: string;
    seoDescription: string;
  };
}

export const DICTIONARY: Record<Locale, LocalizedDictionary> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      industries: "Industries",
      caseStudies: "Case Studies",
      clients: "Clients",
      insights: "Insights",
      contact: "Contact",
      bookCall: "Book a Strategy Call",
      languageLabel: "Region / Language",
    },
    hero: {
      announcement: "Featured Case Study: Dermatiqua — 290 Meta Conversations at ₹39.58",
      announcementCta: "View Case Study",
      badge: "Mumbai · UAE · UK · US · Agency Since 2021",
      h1Start: "Performance marketing & websites for",
      h1Highlight: "growing brands",
      h1End: "in India, UAE, UK and US",
      subline:
        "Founded in Mumbai in 2021 with 8+ years of leadership expertise, we have delivered 400+ projects across 28+ brand partners—combining conversion-ready web builds, paid ads, and search visibility.",
      primaryCta: "Book a free strategy call",
      secondaryCta: "See case studies",
      showreelEyebrow: "Digital Coyotes Showreel",
      showreelCaption: "Websites, Branding & Paid Acquisition — Led by Suraj Bakale & Team",
      seoTitle: "Digital Coyotes | Performance Marketing, Web Design & SEO Agency",
      seoDescription:
        "Digital Coyotes helps growing brands in India, UAE, UK, and US scale with conversion-focused websites, Meta & Google Ads, branding, SEO, and AEO.",
    },
    proof: {
      projectsLabel: "Projects Delivered",
      clientsLabel: "Brand Partners (10+ International)",
      expertiseLabel: "Expertise (Agency since 2021)",
      ratingLabel: "Client Rating (25+ reviews)",
      trustedBy: "Trusted by growing brands across industries",
      viewAllClients: "View all clients →",
    },
    sections: {
      caseStudiesEyebrow: "CASE STUDIES",
      caseStudiesTitle: "Real client",
      caseStudiesHighlight: "proof & outcomes",
      viewAllCaseStudies: "View all case studies",
      readCaseStudy: "Read case study",
      servicesEyebrow: "SERVICES",
      servicesTitle: "Digital services built to",
      servicesHighlight: "drive pipeline",
      servicesSub:
        "Clear deliverables, transparent pricing guides, and direct execution across search, paid media, web, and brand.",
      industriesEyebrow: "INDUSTRIES",
      industriesTitle: "Sector experience backed by",
      industriesHighlight: "active clients",
      industriesClientsPrefix: "Clients:",
      marketsEyebrow: "MARKETS WE SERVE",
      marketsTitle: "Local roots in India,",
      marketsHighlight: "global delivery",
      processEyebrow: "OUR PROCESS",
      processTitle: "How we move from",
      processHighlight: "audit to growth",
      testimonialsEyebrow: "CLIENT PERSPECTIVES",
      testimonialsTitle: "What partners say after",
      testimonialsHighlight: "shipping with us",
      exploreCaseStudies: "Explore full case studies →",
      caseStudyLink: "Case study",
      faqEyebrow: "FREQUENTLY ASKED QUESTIONS",
      faqTitle: "Answers before you",
      faqHighlight: "book a call",
      auditTitle: "Want a quick 48-hour review of your current website or ad account?",
      auditSub: "Share your URL on our Contact page and we will send prioritized fixes.",
      auditCta: "Request Review",
    },
    processSteps: [
      {
        step: "01",
        title: "Discover",
        desc: "We audit your website, ad accounts, competitors, and buyer journey to spot the fastest revenue leaks.",
      },
      {
        step: "02",
        title: "Strategy",
        desc: "We align positioning, channel mix, tracking setup, and 90-day KPIs around qualified leads or sales.",
      },
      {
        step: "03",
        title: "Launch",
        desc: "Our designers, developers, and media buyers ship pages, creatives, and campaigns in clean sprints.",
      },
      {
        step: "04",
        title: "Optimise & Report",
        desc: "We cut wasted spend, double down on winners, and share transparent weekly & monthly metrics.",
      },
    ],
    faqs: [
      {
        q: "How much do Digital Coyotes retainers and website projects cost?",
        a: "Website design and development projects typically start from ₹45,000 ($650 USD / AED 2,400), while monthly SEO, AEO, and performance marketing retainers start from ₹25,000/month ($350 USD). Every proposal includes clear deliverables and timelines upfront.",
      },
      {
        q: "How quickly can we launch a website or ad campaign?",
        a: "Performance marketing campaigns (Meta Ads and Google Ads) usually go live within 7–10 business days after onboarding and tracking setup. Corporate websites take 3–5 weeks depending on page count and integrations.",
      },
      {
        q: "Do you work with international clients outside Mumbai and India?",
        a: "Yes. We serve 28+ brand partners including 10+ international brands across the UAE, UK, and US. Our team overlaps directly with Gulf, UK, and US morning hours via Slack, WhatsApp, email, and scheduled video calls.",
      },
      {
        q: "What makes Digital Coyotes different from larger agencies?",
        a: "You work directly with senior strategists, designers, and developers—not layers of account coordinators. Founded in 2021 with 8+ years of leadership experience, we keep reporting transparent and tied to measurable leads or revenue.",
      },
      {
        q: "How do you report campaign results and ROI?",
        a: "Every client receives live tracking via GA4, Meta Conversions API, and clear weekly or monthly performance summaries covering spend, cost per lead, conversion rate, and organic keyword growth.",
      },
      {
        q: "Do you offer white-label SEO, PPC, or web development for overseas agencies?",
        a: "Yes. We partner with 5+ associate agencies and provide dedicated white-label web development, technical SEO, and paid media execution under strict NDA.",
      },
    ],
    serviceNames: {
      seo: {
        name: "SEO",
        desc: "Technical SEO, keyword architecture, local map rankings, and authority content built for long-term organic growth.",
        price: "From ₹25,000 / $350 / AED 1,300 mo",
      },
      "aeo-geo": {
        name: "AEO & GEO (AI Search)",
        desc: "Answer-first content, entity consistency, schema, and AI-crawler readiness so ChatGPT, Gemini, and Perplexity cite your brand.",
        price: "From ₹30,000 / $400 / AED 1,500 mo",
      },
      "meta-ads": {
        name: "Meta Ads",
        desc: "Scroll-stopping reels, static ad testing, WhatsApp/lead funnels, and Conversions API tracking built to lower CPL and scale ROAS.",
        price: "From ₹25,000 / $350 mo",
      },
      "google-ads": {
        name: "Google Ads",
        desc: "Search, Shopping, and Performance Max campaigns with tight keyword intent, negative lists, and conversion tracking.",
        price: "From ₹25,000 / $350 mo",
      },
      "website-design": {
        name: "Website Design & Development",
        desc: "Mobile-first UI/UX, clean code, fast Core Web Vitals, and built-in SEO structure for service businesses and B2B brands.",
        price: "From ₹45,000 / $650 / AED 2,400",
      },
      ecommerce: {
        name: "E-Commerce & Shopify",
        desc: "Shopify & WooCommerce storefronts, checkout CRO, and marketplace listing & ad optimization built to increase AOV.",
        price: "From ₹55,000 / $800",
      },
      branding: {
        name: "Branding & Identity",
        desc: "Positioning, logo systems, typography, colour palettes, packaging, and brand guidelines that earn instant trust.",
        price: "From ₹35,000 / $500 / AED 1,850",
      },
      "social-media": {
        name: "Social Media & Content",
        desc: "Content calendars, Reels & short-form video production, LinkedIn executive presence, and creator collaborations.",
        price: "From ₹25,000 / $350 mo",
      },
      "digital-360": {
        name: "Digital 360",
        desc: "Your whole marketing team in one retainer—SEO, AI search, PPC, social, email & CRO.",
        price: "From ₹65,000 / $950 / AED 3,500 mo",
      },
      "email-marketing": {
        name: "Email Marketing",
        desc: "Campaigns and automated flows that bring customers back.",
        price: "From ₹20,000 / $300 mo",
      },
    },
    footer: {
      eyebrow: "READY TO GROW?",
      headingStart: "Book a strategy call with",
      headingHighlight: "Digital Coyotes",
      sub: "Serving growth-focused brands across Mumbai, India, UAE, UK, and US. Get a clear roadmap and pricing in 48 hours.",
      primaryCta: "Book a Free Strategy Call",
      secondaryCta: "See Case Studies",
      tagline: "Performance marketing, conversion-focused websites, branding, and SEO/AEO built for measurable pipeline.",
      companyHeading: "Company",
      servicesHeading: "Services",
      contactHeading: "Contact Mumbai HQ",
      founderLinkedIn: "Founder LinkedIn (Suraj Bakale) →",
      rights: "All rights reserved.",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      cookies: "Cookie Policy",
      cookieSettings: "Cookie Settings",
    },
    mobileBar: {
      call: "Call",
      whatsapp: "WhatsApp",
      bookCall: "Book Call",
    },
    cookieBanner: {
      title: "Cookie Preferences",
      body: "We use essential cookies for site functionality and analytics cookies (GA4) to improve performance.",
      acceptAll: "Accept All",
      essentialOnly: "Essential Only",
    },
    contact: {
      label: "CONTACT US",
      title: "Book a strategy call or",
      highlight: "request a 48h audit",
      description:
        "Serving growing brands across Mumbai, India, UAE, UK, and US. Share your goals and website URL—we will reply within one business day.",
      cta: "Send Project Brief",
      secondaryCta: "See Case Studies",
      formTitle: "Tell us about your project",
      whatsappLead: "Prefer a quick WhatsApp message? Reach us directly on",
      nameLabel: "Name *",
      emailLabel: "Work Email *",
      phoneLabel: "Phone / WhatsApp",
      websiteLabel: "Website URL",
      serviceLabel: "Primary Service *",
      budgetLabel: "Estimated Budget",
      goalsLabel: "Project Goals *",
      submit: "Submit Inquiry",
      directChannels: "Direct channels",
      hoursTitle: "Time-Zone Coverage",
      hoursBody: "Mon–Sat · 10:00 AM–7:30 PM IST (daily overlap with UAE, UK & US East)",
      officeTitle: "Mumbai Office",
      seoTitle: "Contact Digital Coyotes | Book a Free Strategy Call or Audit",
      seoDescription:
        "Get in touch with Digital Coyotes (hello@digitalcoyotes.com, +91 96533 74574) for SEO, Meta & Google Ads, Web Design, and Branding proposals.",
    },
  },

  "en-us": {
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      industries: "Industries",
      caseStudies: "Case Studies",
      clients: "Clients",
      insights: "Insights",
      contact: "Contact",
      bookCall: "Book a Strategy Call",
      languageLabel: "Region / Language",
    },
    hero: {
      announcement: "Featured Case Study: Athena Global Logistics (+145% B2B Inquiries)",
      announcementCta: "View Case Study",
      badge: "US Dedicated Teams · EST & PST Overlap",
      h1Start: "Dedicated offshore marketing & websites for",
      h1Highlight: "US growth brands",
      h1End: "and agencies",
      subline:
        "Scale faster with a senior Mumbai-based execution team—400+ projects delivered across 28+ brand partners, transparent USD pricing, strict NDA protection, and daily EST morning overlap.",
      primaryCta: "Book a free US strategy call",
      secondaryCta: "See case studies",
      showreelEyebrow: "US Offshore & Agency Delivery",
      showreelCaption: "Websites, Shopify, SEO/AEO & Paid Media — Transparent USD Retainers",
      seoTitle: "Digital Coyotes US | Offshore Performance Marketing, SEO & Web Design",
      seoDescription:
        "Dedicated offshore SEO, AEO, Meta & Google Ads, and Shopify/React web development for US healthcare, D2C brands, and agencies in USD.",
    },
    proof: {
      projectsLabel: "Projects Delivered",
      clientsLabel: "Brand Partners (10+ International)",
      expertiseLabel: "Years Leadership Experience",
      ratingLabel: "Client Rating (25+ reviews)",
      trustedBy: "Trusted by D2C, healthcare, B2B, and agency partners",
      viewAllClients: "View all clients →",
    },
    sections: {
      caseStudiesEyebrow: "CASE STUDIES",
      caseStudiesTitle: "Verified client",
      caseStudiesHighlight: "results & ROI",
      viewAllCaseStudies: "View all case studies",
      readCaseStudy: "Read case study",
      servicesEyebrow: "US SERVICES & PRICING",
      servicesTitle: "Growth programs built for",
      servicesHighlight: "US pipeline & ROAS",
      servicesSub:
        "Clear monthly USD deliverables, strict NDA/IP ownership, and direct Slack & Zoom collaboration during US business hours.",
      industriesEyebrow: "US & GLOBAL SECTORS",
      industriesTitle: "Proven playbooks in",
      industriesHighlight: "high-growth verticals",
      industriesClientsPrefix: "Portfolio:",
      marketsEyebrow: "COVERAGE & CURRENCIES",
      marketsTitle: "Dedicated US delivery backed by",
      marketsHighlight: "global specialists",
      processEyebrow: "OUR PROCESS",
      processTitle: "How we move from",
      processHighlight: "audit to scale",
      testimonialsEyebrow: "CLIENT PERSPECTIVES",
      testimonialsTitle: "What partners say after",
      testimonialsHighlight: "shipping with us",
      exploreCaseStudies: "Explore full case studies →",
      caseStudyLink: "Case study",
      faqEyebrow: "US BUYER FAQ",
      faqTitle: "Common questions from",
      faqHighlight: "US founders & agencies",
      auditTitle: "Want a 48-hour teardown of your US site, SEO, or ad account?",
      auditSub: "Send your URL and we will return a prioritized USD growth action plan.",
      auditCta: "Request 48h Audit",
    },
    processSteps: [
      {
        step: "01",
        title: "Discover",
        desc: "We audit your site speed, conversion funnel, ad accounts, and US competitors to isolate revenue leaks.",
      },
      {
        step: "02",
        title: "Strategy",
        desc: "We align messaging, channel mix, GA4/CAPI tracking, and 90-day pipeline goals under NDA.",
      },
      {
        step: "03",
        title: "Launch",
        desc: "Our designers, developers, and media buyers ship pages, creatives, and campaigns in weekly sprints.",
      },
      {
        step: "04",
        title: "Optimize & Report",
        desc: "We cut wasted ad spend, scale winning creative, and report clear weekly USD metrics.",
      },
    ],
    faqs: [
      {
        q: "How does Digital Coyotes overlap with US EST and PST business hours?",
        a: "Our Mumbai team holds dedicated morning overlap with US East Coast (EST) daily for live Zoom standups, Slack reviews, and campaign launches, plus asynchronous Loom updates for PST teams.",
      },
      {
        q: "What are your typical USD pricing ranges for US clients?",
        a: "Custom websites start at $650 USD, Shopify storefronts from $800 USD, and dedicated monthly SEO, AEO, Meta Ads, or Google Ads retainers start at $350–$400 USD/month.",
      },
      {
        q: "Do you sign US NDAs and provide full IP ownership?",
        a: "Yes. Every US brand and white-label agency engagement includes mutual NDA protection, full source-code and ad-account ownership, and simple Wise, Stripe, or international wire billing.",
      },
      {
        q: "Can US marketing agencies hire you as a white-label delivery partner?",
        a: "Yes. We already support 5+ partner agencies with white-label technical SEO, React/WordPress builds, and paid media execution.",
      },
      {
        q: "Do you support US-focused healthcare, D2C, and Shopify brands?",
        a: "Yes—our active roster includes healthcare clinics, skincare D2C, real estate, and logistics businesses with conversion-ready web and paid media playbooks.",
      },
    ],
    serviceNames: {
      seo: {
        name: "SEO",
        desc: "Technical SEO, US keyword architecture, local citations, and authority content built for compounding organic pipeline.",
        price: "From $350 USD / mo",
      },
      "aeo-geo": {
        name: "AEO & GEO (AI Search)",
        desc: "Answer-first copy, schema, and AI-crawler optimization so ChatGPT, Perplexity, and Google AI Overviews cite your brand.",
        price: "From $400 USD / mo",
      },
      "meta-ads": {
        name: "Meta Ads",
        desc: "Creative testing, Reels/static ads, and Conversions API tracking engineered to lower CPA and scale D2C ROAS.",
        price: "From $350 USD / mo",
      },
      "google-ads": {
        name: "Google Ads",
        desc: "High-intent Search, Google Shopping, and Performance Max with strict negative keyword discipline and GA4 tracking.",
        price: "From $350 USD / mo",
      },
      "website-design": {
        name: "Website Design & Development",
        desc: "Mobile-first UI/UX, React/Next.js/WordPress builds, Core Web Vitals speed, and technical SEO baked in.",
        price: "From $650 USD",
      },
      ecommerce: {
        name: "E-Commerce & Shopify",
        desc: "Shopify & WooCommerce storefronts, checkout CRO, and Amazon/Merchant Center optimization built to lift AOV.",
        price: "From $800 USD",
      },
      branding: {
        name: "Branding & Identity",
        desc: "Positioning, logo systems, color/typography palettes, packaging, and brand books built for US buyer trust.",
        price: "From $500 USD",
      },
      "social-media": {
        name: "Social Media & Content",
        desc: "Editorial calendars, Reels/TikTok/Shorts video editing, LinkedIn B2B authority, and creator collaborations.",
        price: "From $350 USD / mo",
      },
      "digital-360": {
        name: "Digital 360",
        desc: "Your whole marketing team in one USD retainer—SEO, AI search, PPC, social & CRO.",
        price: "From $950 USD / mo",
      },
      "email-marketing": {
        name: "Email Marketing",
        desc: "Lifecycle flows and campaigns that bring US buyers back.",
        price: "From $300 USD / mo",
      },
    },
    footer: {
      eyebrow: "SCALE WITH US",
      headingStart: "Book a US strategy call with",
      headingHighlight: "Digital Coyotes",
      sub: "Transparent USD retainers, mutual NDA protection, and daily EST overlap—get a custom roadmap in 48 hours.",
      primaryCta: "Book a Free US Call",
      secondaryCta: "See Case Studies",
      tagline: "Dedicated offshore performance marketing, conversion-focused websites, and SEO/AEO for US brands and agencies.",
      companyHeading: "Company",
      servicesHeading: "Services",
      contactHeading: "Global Delivery HQ",
      founderLinkedIn: "Founder LinkedIn (Suraj Bakale) →",
      rights: "All rights reserved.",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      cookies: "Cookie Policy",
      cookieSettings: "Cookie Settings",
    },
    mobileBar: {
      call: "Call",
      whatsapp: "WhatsApp",
      bookCall: "Book Call",
    },
    cookieBanner: {
      title: "Cookie Preferences",
      body: "We use essential cookies for site functionality and analytics cookies (GA4) to improve performance.",
      acceptAll: "Accept All",
      essentialOnly: "Essential Only",
    },
    contact: {
      label: "US & GLOBAL DESK",
      title: "Book a US strategy call or",
      highlight: "request a 48h audit",
      description:
        "Working with US startups, D2C stores, and agencies on transparent USD retainers with daily EST overlap. Expect a reply within 1 business day.",
      cta: "Send Project Brief",
      secondaryCta: "See Case Studies",
      formTitle: "Share your US project scope",
      whatsappLead: "Prefer WhatsApp or direct email? Reach us on",
      nameLabel: "Full Name *",
      emailLabel: "Work Email *",
      phoneLabel: "Phone / WhatsApp",
      websiteLabel: "Website URL",
      serviceLabel: "Primary Service *",
      budgetLabel: "Monthly / Project Budget (USD)",
      goalsLabel: "Project Goals & Timeline *",
      submit: "Submit Inquiry",
      directChannels: "Direct channels",
      hoursTitle: "US Time-Zone Overlap",
      hoursBody: "Daily EST morning overlap via Zoom, Slack & email · 48-hour audit turnaround",
      officeTitle: "Delivery Studio (Mumbai HQ)",
      seoTitle: "Contact Digital Coyotes US | Book a Strategy Call (USD)",
      seoDescription:
        "Contact Digital Coyotes for dedicated US offshore SEO, AEO, Meta & Google Ads, and Shopify/React web development in USD.",
    },
  },

  "ar-ae": {
    nav: {
      home: "الرئيسية",
      about: "من نحن",
      services: "الخدمات",
      industries: "القطاعات",
      caseStudies: "دراسات الحالة",
      clients: "العملاء",
      insights: "المقالات",
      contact: "تواصل معنا",
      bookCall: "احجز استشارة مجانية",
      languageLabel: "اللغة / المنطقة",
    },
    hero: {
      announcement: "دراسة حالة مميزة: أثينا للخدمات اللوجستية (+١٤٥٪ استفسارات B2B)",
      announcementCta: "عرض دراسة الحالة",
      badge: "دبي · الإمارات · الخليج · منذ ٢٠٢١",
      h1Start: "التسويق بالأداء وتصميم المواقع للعلامات",
      h1Highlight: "النامية في دبي والإمارات",
      h1End: "والخليج",
      subline:
        "تأسست ديجيتال كويوتس عام ٢٠٢١ بخبرة قيادية تتجاوز ٨ سنوات، ونفذنا أكثر من ٤٠٠ مشروع لأكثر من ٢٨ شريكاً تجارياً — نجمع بين المواقع سريعة التحويل، وإعلانات ميتا وجوجل، وتحسين محركات البحث والذكاء الاصطناعي بأسعار واضحة بالدرهم الإماراتي.",
      primaryCta: "احجز مكالمة استراتيجية مجانية",
      secondaryCta: "استعرض دراسات الحالة",
      showreelEyebrow: "عرض أعمال ديجيتال كويوتس",
      showreelCaption: "مواقع إلكترونية، هوية بصرية، وإعلانات ممولة لدبي والإمارات — بإشراف سوراج باكالي والفريق",
      seoTitle: "ديجيتال كويوتس دبي | وكالة تسويق رقمي وتصميم مواقع وSEO في الإمارات",
      seoDescription:
        "وكالة تسويق بالأداء وتصميم مواقع ومتاجر شوبيفاي وSEO وAEO للعلامات التجارية في دبي والإمارات بأسعار شفافة بالدرهم الإماراتي وتواصل سريع عبر واتساب.",
    },
    proof: {
      projectsLabel: "مشروعاً منجزاً",
      clientsLabel: "شريكاً تجارياً (١٠+ علامات دولية)",
      expertiseLabel: "سنوات خبرة (منذ ٢٠٢١)",
      ratingLabel: "تقييم العملاء (٢٥+ مراجعة)",
      trustedBy: "علامات تجارية تثق بنا في الإمارات والمنطقة",
      viewAllClients: "عرض جميع العملاء ←",
    },
    sections: {
      caseStudiesEyebrow: "دراسات الحالة",
      caseStudiesTitle: "نتائج حقيقية",
      caseStudiesHighlight: "وأرقام موثقة",
      viewAllCaseStudies: "عرض كافة دراسات الحالة",
      readCaseStudy: "اقرأ دراسة الحالة",
      servicesEyebrow: "خدماتنا في دبي والإمارات",
      servicesTitle: "خدمات رقمية مصممة",
      servicesHighlight: "لزيادة العملاء والمبيعات",
      servicesSub:
        "مخرجات واضحة، وأدلة أسعار شفافة بالدرهم الإماراتي، وتنفيذ مباشر عبر السيو والبحث بالذكاء الاصطناعي والإعلانات وتطوير المواقع.",
      industriesEyebrow: "القطاعات",
      industriesTitle: "خبرة متخصصة مع",
      industriesHighlight: "عملاء فعليين",
      industriesClientsPrefix: "العملاء:",
      marketsEyebrow: "الأسواق التي نخدمها",
      marketsTitle: "تواصل سريع في دبي والإمارات",
      marketsHighlight: "وتنفيذ عالمي",
      processEyebrow: "منهجية العمل",
      processTitle: "كيف ننتقل من",
      processHighlight: "التدقيق إلى النمو",
      testimonialsEyebrow: "آراء الشركاء",
      testimonialsTitle: "ماذا يقول عملاؤنا",
      testimonialsHighlight: "عن العمل معنا",
      exploreCaseStudies: "تصفح جميع دراسات الحالة ←",
      caseStudyLink: "دراسة الحالة",
      faqEyebrow: "الأسئلة الشائعة",
      faqTitle: "إجابات واضحة قبل",
      faqHighlight: "حجز المكالمة",
      auditTitle: "هل تريد تدقيقاً مجانياً لموقعك أو حسابك الإعلاني خلال ٤٨ ساعة؟",
      auditSub: "أرسل رابط موقعك عبر صفحة التواصل وسنرسل لك خطة تحسين مرتبة حسب الأولوية.",
      auditCta: "اطلب التدقيق المجاني",
    },
    processSteps: [
      {
        step: "01",
        title: "الاستكشاف والتدقيق",
        desc: "نفحص موقعك وحساباتك الإعلانية والمنافسين في سوق دبي والإمارات لتحديد أسرع فرص التحويل.",
      },
      {
        step: "02",
        title: "الاستراتيجية",
        desc: "نحدد الرسائل التسويقية، القنوات الإعلانية، ربط التتبع (GA4 وCAPI)، ومؤشرات الأداء لـ ٩٠ يوماً.",
      },
      {
        step: "03",
        title: "الإطلاق السريع",
        desc: "يقوم فريق التصميم والبرمجة وإدارة الحملات بإطلاق الصفحات والإعلانات بجودة عالية.",
      },
      {
        step: "04",
        title: "التحسين والتقارير",
        desc: "نوقف الهدر الإعلاني، ونضاعف ميزانية الإعلانات الرابحة، ونشارك تقارير أسبوعية وشهرية شفافة.",
      },
    ],
    faqs: [
      {
        q: "كم تكلفة تصميم المواقع والتسويق الشهري في دبي والإمارات؟",
        a: "تبدأ مشاريع تصميم وتطوير المواقع من ٢,٤٠٠ درهم إماراتي (٦٥٠ دولار)، بينما تبدأ باقات تحسين محركات البحث (SEO) وإعلانات ميتا وجوجل الشهرية من ١,٣٠٠ درهم إماراتي شهرياً، مع توضيح كافة المخرجات والجدول الزمني مسبقاً.",
      },
      {
        q: "هل تتوافق ساعات عملكم مع توقيت دبي والإمارات؟",
        a: "نعم، الفارق الزمني مع دبي ساعة ونصف فقط، مما يتيح تواصلاً فورياً طوال اليوم عبر واتساب واجتماعات الفيديو.",
      },
      {
        q: "هل تقدمون مواقع وحملات إعلانية باللغتين العربية والإنجليزية؟",
        a: "نعم، نصمم صفحات ومحتوى تسويقي يدعم اللغة العربية (RTL) والإنجليزية بما يناسب الجمهور المحلي والدولي في الإمارات.",
      },
      {
        q: "كم يستغرق إطلاق الموقع أو الحملة الإعلانية؟",
        a: "تُطلق حملات ميتا وجوجل عادة خلال ٧ إلى ١٠ أيام عمل بعد إعداد التتبع، بينما تستغرق المواقع المتكاملة من ٣ إلى ٥ أسابيع.",
      },
      {
        q: "كيف تتابعون نتائج الحملات والعائد على الاستثمار؟",
        a: "نربط Google Analytics 4 وMeta Conversions API ونوفر تقارير واضحة تغطي الإنفاق، وتكلفة العميل المحتمل (CPL)، ومعدل التحويل، وترتيب الكلمات المفتاحية.",
      },
    ],
    serviceNames: {
      seo: {
        name: "تحسين محركات البحث (SEO)",
        desc: "تحسين السيو التقني، الكلمات المفتاحية التجارية، وخرائط جوجل المحلية لجلب عملاء دائمين في الإمارات.",
        price: "ابتداءً من ١,٣٠٠ د.إ / شهر",
      },
      "aeo-geo": {
        name: "الظهور في محركات الذكاء الاصطناعي (AEO & GEO)",
        desc: "تهيئة موقعك وبيانات Schema ليتم ترشيح علامتك في ChatGPT وGemini وPerplexity.",
        price: "ابتداءً من ١,٥٠٠ د.إ / شهر",
      },
      "meta-ads": {
        name: "إعلانات ميتا (إنستغرام وفيسبوك)",
        desc: "فيديوهات قصيرة وإعلانات تحويل عبر واتساب ونماذج العملاء مع تتبع Conversions API.",
        price: "ابتداءً من ١,٣٠٠ د.إ / شهر",
      },
      "google-ads": {
        name: "إعلانات جوجل",
        desc: "حملات البحث والتسوق Performance Max باستهداف دقيق ومنع النقرات غير المجدية.",
        price: "ابتداءً من ١,٣٠٠ د.إ / شهر",
      },
      "website-design": {
        name: "تصميم وتطوير المواقع",
        desc: "مواقع سريعة متوافقة مع الجوال، مبنية على React وWordPress مع تهيئة SEO كاملة.",
        price: "ابتداءً من ٢,٤٠٠ د.إ",
      },
      ecommerce: {
        name: "المتاجر الإلكترونية وشوبيفاي",
        desc: "تطوير متاجر Shopify وWooCommerce ورفع معدل إتمام الطلب وقيمة السلة.",
        price: "ابتداءً من ٢,٩٥٠ د.إ",
      },
      branding: {
        name: "الهوية البصرية والعلامة التجارية",
        desc: "تصميم الشعار، دليل الهوية البصرية، الألوان، والتغليف بمستوى يليق بالسوق الخليجي والدولي.",
        price: "ابتداءً من ١,٨٥٠ د.إ",
      },
      "social-media": {
        name: "إدارة التواصل الاجتماعي والمحتوى",
        desc: "خطط محتوى شهرية، مونتاج ريلز، وإدارة لينكدإن وإنستغرام لبناء الثقة والمبيعات.",
        price: "ابتداءً من ١,٣٠٠ د.إ / شهر",
      },
      "digital-360": {
        name: "Digital 360 (فريق تسويق متكامل)",
        desc: "فريقك التسويقي الكامل في باقة واحدة — سيو، ذكاء اصطناعي، إعلانات، محتوى وبريد.",
        price: "ابتداءً من ٣,٥٠٠ د.إ / شهر",
      },
      "email-marketing": {
        name: "التسويق عبر البريد الإلكتروني",
        desc: "حملات وأتمتة تعيد العملاء للشراء مجدداً.",
        price: "ابتداءً من ١,١٠٠ د.إ / شهر",
      },
    },
    footer: {
      eyebrow: "هل أنت مستعد للنمو؟",
      headingStart: "احجز مكالمة استراتيجية مع",
      headingHighlight: "ديجيتال كويوتس",
      sub: "نخدم العلامات التجارية في دبي والإمارات والهند وبريطانيا وأمريكا. احصل على خطة وتسعير خلال ٤٨ ساعة.",
      primaryCta: "احجز مكالمة استراتيجية مجانية",
      secondaryCta: "استعرض دراسات الحالة",
      tagline: "تسويق بالأداء، مواقع سريعة التحويل، هوية بصرية، وتحسين محركات البحث والذكاء الاصطناعي.",
      companyHeading: "الشركة",
      servicesHeading: "الخدمات",
      contactHeading: "تواصل معنا (دبي والهند)",
      founderLinkedIn: "حساب المؤسس على لينكدإن (سوراج باكالي) ←",
      rights: "جميع الحقوق محفوظة.",
      privacy: "سياسة الخصوصية",
      terms: "شروط الاستخدام",
      cookies: "سياسة ملفات الارتباط",
      cookieSettings: "إعدادات ملفات الارتباط",
    },
    mobileBar: {
      call: "اتصال",
      whatsapp: "واتساب",
      bookCall: "احجز مكالمة",
    },
    cookieBanner: {
      title: "تفضيلات ملفات تعريف الارتباط",
      body: "نستخدم ملفات تعريف ارتباط أساسية لعمل الموقع وملفات تحليلية (GA4) لتحسين الأداء.",
      acceptAll: "قبول الكل",
      essentialOnly: "الأساسية فقط",
    },
    contact: {
      label: "مكتب دبي والإمارات",
      title: "احجز استشارة مجانية أو",
      highlight: "اطلب تدقيقاً خلال ٤٨ ساعة",
      description:
        "نخدم الشركات والمتاجر في دبي وأبوظبي والهند وبريطانيا وأمريكا بأسعار واضحة وتواصل فوري عبر واتساب.",
      cta: "أرسل تفاصيل مشروعك",
      secondaryCta: "استعرض دراسات الحالة",
      formTitle: "أخبرنا عن مشروعك",
      whatsappLead: "تفضل المحادثة السريعة عبر واتساب؟ تواصل مباشرة على",
      nameLabel: "الاسم الكامل *",
      emailLabel: "البريد الإلكتروني للعمل *",
      phoneLabel: "رقم الهاتف / واتساب",
      websiteLabel: "رابط الموقع الإلكتروني",
      serviceLabel: "الخدمة المطلوبة *",
      budgetLabel: "الميزانية التقديرية (درهم / دولار)",
      goalsLabel: "أهداف المشروع والجدول الزمني *",
      submit: "إرسال الطلب",
      directChannels: "قنوات التواصل المباشر",
      hoursTitle: "ساعات العمل بتوقيت دبي",
      hoursBody: "الإثنين – السبت · توافق كامل مع ساعات العمل في دبي والخليج عبر واتساب وزوم",
      officeTitle: "المقر الرئيسي (مومباي — خدمة الخليج)",
      seoTitle: "تواصل مع ديجيتال كويوتس دبي | استشارة تسويق وتصميم مواقع",
      seoDescription:
        "تواصل مع ديجيتال كويوتس للحصول على عروض أسعار بالدرهم الإماراتي لخدمات السيو، إعلانات ميتا وجوجل، وتصميم المواقع في دبي والإمارات.",
    },
  },
};
