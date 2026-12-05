export const SITE = {
  name: "Digital Coyotes",
  url: "https://digitalcoyotes.com",
  tagline: "Performance marketing, conversion-focused websites, branding, and SEO/AEO for growing brands in India, UAE, UK, and US.",
  email: "hello@digitalcoyotes.com",
  phone: "+91 96533 74574",
  phoneRaw: "+919653374574",
  whatsappUrl: "https://wa.me/919653374574",
  twitterHandle: "@digitalcoyotes",
  defaultOgImage: "/og-image.png",
  address: {
    line1: "Express Zone, Western Express Hwy",
    line2: "Opp. Reliance Energy, Malad East",
    city: "Mumbai",
    state: "Maharashtra",
    postalCode: "400063",
    country: "India",
    full: "Express Zone, Western Express Hwy, Opp. Reliance Energy, Malad East, Mumbai, Maharashtra 400063, India",
  },
  social: {
    facebook: "https://www.facebook.com/p/Digital-Coyotes-100075989081693/",
    instagram: "https://www.instagram.com/digitalcoyotes",
    linkedin: "https://www.linkedin.com/company/digital-coyotes", // Placeholder — confirm company LinkedIn URL
  },
  founder: {
    name: "Suraj Bakale",
    role: "Founder & CEO",
    experienceSince: "2018",
    agencyFounded: "2021",
    linkedin: "https://www.linkedin.com/in/suraj-bakale", // Placeholder — confirm founder LinkedIn URL
  },
  // Unified stats used consistently across Home, About, and Clients
  stats: {
    clientsCount: "28+",
    clientsLabel: "Brand Partners",
    internationalCount: "10+",
    internationalLabel: "International Brands",
    projectsCount: "400+",
    projectsLabel: "Projects Delivered",
    experienceYears: "8+",
    experienceLabel: "Years Industry Expertise",
    foundedYear: "2021",
    brandDesigns: "60+",
    socialAccounts: "50+",
    agencyPartners: "5+",
    googleRating: "4.9/5", // Placeholder — sync with live Google Business Profile rating
    googleReviewCount: "25+", // Placeholder — sync with live Google Business Profile count
  },
};

export interface ClientItem {
  name: string;
  category: string;
  image: string;
}

export const CLIENTS: ClientItem[] = [
  { name: "CRUST", category: "Electronics", image: "/THE DIGITAL COYOTES/crust.png" },
  { name: "Rajkamal", category: "Lifestyle", image: "/THE DIGITAL COYOTES/rajkamal.png" },
  { name: "iTUDE", category: "Technology", image: "/THE DIGITAL COYOTES/itude.png" },
  { name: "ORRO", category: "Luxury", image: "/THE DIGITAL COYOTES/orro.png" },
  { name: "Culinary Creations", category: "Food & Beverage", image: "/THE DIGITAL COYOTES/culinary creations.png" },
  { name: "RISA NX", category: "Fashion", image: "/THE DIGITAL COYOTES/risenx.png" },
  { name: "Joy Movers", category: "Logistics", image: "/THE DIGITAL COYOTES/joymovers.png" },
  { name: "Vinshar Integrated Services", category: "Services", image: "/THE DIGITAL COYOTES/vinshar.png" },
  { name: "Trillium Real Estate", category: "Real Estate", image: "/THE DIGITAL COYOTES/trillium.png" },
  { name: "SH Productions", category: "Media", image: "/THE DIGITAL COYOTES/saiproductions.png" },
  { name: "RISA by Rinkesh & Sanchi", category: "Fashion", image: "/THE DIGITAL COYOTES/risabyrinkeshandsanchi.png" },
  { name: "SAR Venture Pvt Ltd", category: "Finance", image: "/THE DIGITAL COYOTES/sarventurepvtltd.png" },
  { name: "Athena Global Logistics", category: "Logistics", image: "/THE DIGITAL COYOTES/athenagloballogistics.jpeg" },
  { name: "Bakelette", category: "Food & Beverage", image: "/THE DIGITAL COYOTES/bakelette-logo-0LT-_flN.png" },
  { name: "Clickcab", category: "Transport", image: "/THE DIGITAL COYOTES/clickcab.jpeg" },
  { name: "Dermatiqua", category: "Health & Beauty", image: "/THE DIGITAL COYOTES/dermatiqua-logo-v2-MPqXf_62.webp" },
  { name: "Espoir", category: "Lifestyle", image: "/THE DIGITAL COYOTES/espoir.jpeg" },
  { name: "Jadha Hospital", category: "Healthcare", image: "/THE DIGITAL COYOTES/jadhahospital.webp" },
  { name: "La Aesthetics", category: "Health & Beauty", image: "/THE DIGITAL COYOTES/laaesthstique.webp" },
  { name: "Nayesha Childcare", category: "Healthcare", image: "/THE DIGITAL COYOTES/nayeshachildcare.png" },
  { name: "Scientech", category: "Technology", image: "/THE DIGITAL COYOTES/scientech.jpeg" },
  { name: "Shree Hospital", category: "Healthcare", image: "/THE DIGITAL COYOTES/shreehospital.png" },
  { name: "Shreevallabh Ayurveda", category: "Healthcare", image: "/THE DIGITAL COYOTES/shreevallabh ayurveda.webp" },
];

export const INDUSTRIES = [
  {
    name: "Healthcare & Hospitals",
    desc: "Patient lead generation, local SEO, and high-trust clinic & hospital websites.",
    examples: "Shree Hospital, Jadha Hospital, Nayesha Childcare",
  },
  {
    name: "Real Estate & Infrastructure",
    desc: "Qualified site-visit funnels, Meta & Google Search ads, and project microsites.",
    examples: "Trillium Real Estate, Vinshar Integrated Services",
  },
  {
    name: "Fashion & Lifestyle",
    desc: "Shopify storefronts, lookbook production, and ROAS-focused paid social campaigns.",
    examples: "RISA NX, RISA by Rinkesh & Sanchi, ORRO",
  },
  {
    name: "Food & Beverage",
    desc: "Brand packaging systems, local discovery, and direct-to-consumer launch campaigns.",
    examples: "Culinary Creations, Bakelette",
  },
  {
    name: "Logistics & B2B Services",
    desc: "B2B corporate web architecture, SEO authority, and international inquiry capture.",
    examples: "Athena Global Logistics, Joy Movers",
  },
  {
    name: "Health, Beauty & Wellness",
    desc: "Consultation booking funnels, skincare D2C growth, and creator collaborations.",
    examples: "Dermatiqua, La Aesthetics, Shreevallabh Ayurveda",
  },
];

export const MARKETS = [
  {
    region: "India",
    cities: ["Mumbai", "Pune", "Satara", "Karad", "Kolhapur", "Indore"],
    coverage: "IST · Mumbai HQ",
    note: "Full-service digital growth, local SEO, and performance marketing from our Mumbai base.",
  },
  {
    region: "UAE / Dubai",
    cities: ["Dubai", "Abu Dhabi"],
    coverage: "GST · 1.5h Overlap",
    note: "Fast WhatsApp collaboration, performance marketing, and bilingual-ready web builds.",
  },
  {
    region: "United Kingdom",
    cities: ["London", "Manchester"],
    coverage: "GMT / BST Overlap",
    note: "Dedicated web, SEO, and white-label delivery with daily IST–GMT/BST overlap.",
  },
  {
    region: "United States",
    cities: ["New York", "Remote US"],
    coverage: "EST / PST Overlap",
    note: "Offshore growth, Shopify, and healthcare/D2C performance teams with clear SLAs.",
  },
];

export const HOME_FAQS = [
  {
    q: "How are Digital Coyotes projects and monthly engagements scoped?",
    a: "Every engagement starts with a 48-hour audit of your current site, search footprint, and ad accounts. We then share a custom Statement of Work outlining exact deliverables, sprint milestones, and timelines tailored to your growth stage.",
  },
  {
    q: "How quickly can we launch a website or ad campaign?",
    a: "Performance marketing campaigns (Meta Ads and Google Ads) usually go live within 7–10 business days after onboarding and tracking setup. Corporate websites take 3–5 weeks depending on page count and custom integrations.",
  },
  {
    q: "Do you work with international clients outside Mumbai and India?",
    a: "Yes. We serve 28+ brand partners including 10+ international brands across the UAE, UK, and US. Our Mumbai team overlaps directly with Gulf, UK, and US morning hours via Slack, WhatsApp, email, and scheduled video calls.",
  },
  {
    q: "What makes Digital Coyotes different from larger agencies?",
    a: "You work directly with senior strategists, designers, and developers—not layers of account coordinators. Founded in 2021 with 8+ years of leadership experience, we keep reporting transparent, contracts flexible, and every campaign tied to measurable leads or revenue.",
  },
  {
    q: "How do you report campaign results and ROI?",
    a: "Every client receives live tracking via GA4, Meta Conversions API, and clear weekly or monthly performance summaries covering spend, cost per lead, conversion rate, organic keyword movement, and next-step actions.",
  },
  {
    q: "Do you offer white-label SEO, PPC, or web development for overseas agencies?",
    a: "Yes. We partner with 5+ associate agencies and provide dedicated white-label web development, technical SEO, and paid media execution under strict NDA.",
  },
];
