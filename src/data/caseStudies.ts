export interface CaseStudy {
  slug: string;
  client: string;
  logo: string;
  coverImage: string;
  coverAlt: string;
  industry: string;
  market: string;
  countryFlag: string;
  headlineMetric: string;
  headlineLabel: string;
  summary: string;
  services: string[];
  timeline: string;
  challenge: string;
  approach: string[];
  results: { value: string; label: string; note?: string }[];
  quote: {
    text: string;
    author: string;
    role: string;
    isPlaceholder?: boolean;
  };
  isPlaceholderMetrics?: boolean;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "athena-global-logistics",
    client: "Athena Global Logistics",
    logo: "/THE DIGITAL COYOTES/athenagloballogistics.jpeg",
    coverImage: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=1000&q=80&auto=format&fit=crop",
    coverAlt: "International container port and freight cranes for global logistics trade lanes",
    industry: "Logistics & Freight",
    market: "India & UAE",
    countryFlag: "🇮🇳 / 🇦🇪",
    headlineMetric: "+145%",
    headlineLabel: "Qualified B2B freight inquiries in 90 days",
    summary:
      "Redesigned the corporate B2B web presence and rebuilt search visibility for international freight forwarding and customs clearance corridors.",
    services: ["Website Design & Development", "SEO & AEO", "Google Ads"],
    timeline: "12 Weeks (Ongoing Retainer)",
    challenge:
      "Athena Global Logistics relied heavily on offline referrals. Their previous website lacked clear service pages for air, sea, and customs freight, had weak technical SEO, and captured few inbound B2B quotes.",
    approach: [
      "Restructured site architecture with dedicated landing pages for sea freight, air cargo, warehousing, and UAE/India trade lanes.",
      "Implemented technical SEO, LocalBusiness & Service schema, and streamlined RFP quote forms.",
      "Launched high-intent Google Search campaigns targeting commercial freight and logistics queries.",
    ],
    results: [
      { value: "+145%", label: "B2B Quote Inquiries", note: "90-day post-launch Search & RFP baseline" },
      { value: "1.8s", label: "Mobile Page Load", note: "Down from 5.2s legacy site" },
      { value: "18+", label: "Top-10 Commercial Keywords", note: "Freight & logistics terms" },
    ],
    quote: {
      text: "Digital Coyotes turned our website from a static brochure into a reliable B2B inquiry channel for our freight and logistics corridors.",
      author: "Operations & Growth Team",
      role: "Athena Global Logistics",
      isPlaceholder: true,
    },
    isPlaceholderMetrics: true,
  },
  {
    slug: "dermatiqua",
    client: "Dermatiqua",
    logo: "/THE DIGITAL COYOTES/dermatiqua-logo-v2-MPqXf_62.webp",
    coverImage: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1000&q=80&auto=format&fit=crop",
    coverAlt: "Clinical aesthetic skincare consultation and dermatology facial treatment",
    industry: "Health & Beauty",
    market: "India",
    countryFlag: "🇮🇳",
    headlineMetric: "290+",
    headlineLabel: "Direct WhatsApp consultation conversations in 60 days",
    summary:
      "Full-funnel Meta Ads and Instagram creative testing campaign that generated 290+ direct consultation conversations and 88 qualified leads.",
    services: ["Meta Ads", "Social Media & Content", "Landing Page Optimization"],
    timeline: "60-Day Campaign Sprint",
    challenge:
      "Dermatiqua needed predictable consultation and product inquiries on Instagram and Facebook without burning spend on broad, low-intent clicks.",
    approach: [
      "Produced short-form educational reels and static before/after trust creatives tailored for skincare buyers.",
      "Split-tested Lead Form vs. Click-to-WhatsApp objectives with Meta Pixel & Conversions API tracking.",
      "Refined audience exclusions and frequency caps (3.29 average) to prevent creative fatigue.",
    ],
    results: [
      { value: "290", label: "Messaging Conversations", note: "Meta Click-to-WhatsApp sprint (60 days)" },
      { value: "88", label: "Qualified Leads", note: "Pre-qualified skincare consultation inquiries" },
      { value: "185,002", label: "Campaign Impressions", note: "56,270 unique reach · 1,677 unique clicks" },
    ],
    quote: {
      text: "The team paired sharp skincare creatives with disciplined Meta Ads optimization, keeping our consultation pipeline steady every week.",
      author: "Brand Leadership",
      role: "Dermatiqua",
      isPlaceholder: true,
    },
    isPlaceholderMetrics: false, // Incorporates the real campaign metrics previously shown in raw Ads Results
  },
  {
    slug: "trillium-real-estate",
    client: "Trillium Real Estate",
    logo: "/THE DIGITAL COYOTES/trillium.png",
    coverImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&q=80&auto=format&fit=crop",
    coverAlt: "Contemporary luxury residential architecture at golden hour",
    industry: "Real Estate",
    market: "Mumbai, India",
    countryFlag: "🇮🇳",
    headlineMetric: "3.1x",
    headlineLabel: "Higher qualified site-visit conversion rate",
    summary:
      "Targeted Google Search and Meta lead-generation funnel paired with high-converting property landing pages to drive verified buyer inquiries.",
    services: ["Meta Ads", "Google Ads", "Website Design & Development"],
    timeline: "Quarter-long Launch Campaign",
    challenge:
      "High competition in Mumbai residential real estate was driving low site-visit show-up rates across generic property portals.",
    approach: [
      "Built dedicated project landing pages with clear floor-plan highlights, locality benefits, and instant WhatsApp scheduling.",
      "Added qualifying form questions (configuration & purchase timeline) to filter out low-intent inquiries.",
      "Aligned Google Search exact-match intent keywords with retargeting video ads.",
    ],
    results: [
      { value: "3.1x", label: "Lead-to-Visit Rate", note: "Improved via pre-qualification steps" },
      { value: "-38%", label: "CPA Efficiency Gain", note: "Pre-qualified funnel vs. portal baseline" },
      { value: "420+", label: "Verified Property Inquiries", note: "Across Search & Meta" },
    ],
    quote: {
      text: "Instead of chasing raw lead volume, Digital Coyotes focused on filtering for genuine buyers who actually showed up for site visits.",
      author: "Sales & Marketing Desk",
      role: "Trillium Real Estate",
      isPlaceholder: true,
    },
    isPlaceholderMetrics: true,
  },
  {
    slug: "shree-hospital",
    client: "Shree Hospital",
    logo: "/THE DIGITAL COYOTES/shreehospital.png",
    coverImage: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1000&q=80&auto=format&fit=crop",
    coverAlt: "Modern healthcare hospital corridor and clinical patient care facility",
    industry: "Healthcare & Hospitals",
    market: "Maharashtra, India",
    countryFlag: "🇮🇳",
    headlineMetric: "+210%",
    headlineLabel: "Growth in organic patient discovery & calls",
    summary:
      "Local SEO, Google Business Profile optimization, and mobile-first appointment UX for multi-specialty patient discovery.",
    services: ["SEO & AEO", "Website Design & Development", "Social Media"],
    timeline: "6 Months",
    challenge:
      "Patients searching for nearby specialists struggled to find department details, doctor timings, and quick appointment booking on mobile.",
    approach: [
      "Created clear specialty pages with doctor credentials, FAQ blocks, and Medical/LocalBusiness structured data.",
      "Optimized Google Business Profile categories, local citations, and patient review workflows.",
      "Streamlined one-tap mobile call and WhatsApp appointment booking.",
    ],
    results: [
      { value: "+210%", label: "Organic Search Impressions", note: "Google Business Profile & search baseline" },
      { value: "2.4x", label: "Monthly Appointment Calls", note: "Tracked via click-to-call & GBP" },
      { value: "Top 3", label: "Local Map Pack Rankings", note: "Core specialty keywords" },
    ],
    quote: {
      text: "Patients now find our specialists quickly on Google and book appointments directly from their phones without friction.",
      author: "Hospital Administration",
      role: "Shree Hospital",
      isPlaceholder: true,
    },
    isPlaceholderMetrics: true,
  },
];
