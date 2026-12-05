import { Link } from "react-router-dom";
import { useLocale } from "@/lib/locale";

interface ServicePillarCard {
  id: string;
  step: string;
  title: string;
  description: string;
  theme: "orange" | "light";
  tags: { label: string; slug: string }[];
  ctaLink: string;
  image: string;
  imageAlt: string;
}

const SERVICE_PILLARS: ServicePillarCard[] = [
  {
    id: "websites-apps",
    step: "01",
    title: "Websites & Apps",
    description:
      "We build fast, conversion-oriented websites, corporate portals, and landing page funnels across React, Next.js, Webflow, and WordPress. From UI/UX strategy to launch, our team pairs brand clarity with technical SEO and sub-2-second performance.",
    theme: "light",
    tags: [
      { label: "Web Design & Dev", slug: "website-design" },
      { label: "Mobile-First UI", slug: "website-design" },
      { label: "Landing Page CRO", slug: "website-design" },
      { label: "Schema & Speed", slug: "seo" },
    ],
    ctaLink: "/services/website-design",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80&auto=format&fit=crop",
    imageAlt: "Modern dark laptop coding and conversion web interface showcase",
  },
  {
    id: "seo-ai-search",
    step: "02",
    title: "SEO & AI Search (AEO / GEO)",
    description:
      "We structure your technical site architecture, entity schema, and high-intent commercial pages so buyers discover your brand across Google Search, Google Business Profile, ChatGPT, Gemini, and AI Overviews.",
    theme: "orange",
    tags: [
      { label: "Technical SEO", slug: "seo" },
      { label: "AEO & GEO", slug: "aeo-geo" },
      { label: "Local Map Pack", slug: "seo" },
      { label: "AI Citations", slug: "aeo-geo" },
    ],
    ctaLink: "/services/seo",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&q=80&auto=format&fit=crop",
    imageAlt: "Search performance analytics and organic ranking growth dashboard",
  },
  {
    id: "paid-search-meta",
    step: "03",
    title: "Google Ads & Paid Social",
    description:
      "We engineer full-funnel Search, Shopping, PMax, and Meta Reels campaigns backed by GA4 enhanced conversions, Meta Pixel + Conversions API, and Click-to-WhatsApp routing so ad spend captures ready-to-buy prospects.",
    theme: "light",
    tags: [
      { label: "Google Search Ads", slug: "google-ads" },
      { label: "Meta Ads & Reels", slug: "meta-ads" },
      { label: "WhatsApp Funnels", slug: "meta-ads" },
      { label: "Conversion Tracking", slug: "google-ads" },
    ],
    ctaLink: "/services/google-ads",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80&auto=format&fit=crop",
    imageAlt: "Live PPC attribution and search conversion telemetry dashboard",
  },
  {
    id: "ecommerce-shopify",
    step: "04",
    title: "E-Commerce & Shopify",
    description:
      "We design, launch, and scale high-converting Shopify, WooCommerce, and marketplace storefronts—pairing fast mobile product pages, clean merchandising, checkout optimization, and multi-channel shopping feeds.",
    theme: "orange",
    tags: [
      { label: "Shopify Builds", slug: "ecommerce" },
      { label: "WooCommerce", slug: "ecommerce" },
      { label: "Checkout CRO", slug: "ecommerce" },
      { label: "Marketplace Growth", slug: "ecommerce" },
    ],
    ctaLink: "/services/ecommerce",
    image:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1000&q=80&auto=format&fit=crop",
    imageAlt: "Modern online checkout flow and digital commerce payment experience",
  },
  {
    id: "branding-identity",
    step: "05",
    title: "Branding & Visual Systems",
    description:
      "We craft memorable brand identities—from positioning and vector logo systems to packaging, typography rules, and digital design guidelines—backed by 60+ identity deliveries across D2C, healthcare, and B2B brands.",
    theme: "light",
    tags: [
      { label: "Brand Identity", slug: "branding" },
      { label: "Logo Systems", slug: "branding" },
      { label: "Packaging Design", slug: "branding" },
      { label: "UI Design Systems", slug: "website-design" },
    ],
    ctaLink: "/services/branding",
    image:
      "https://images.unsplash.com/photo-1481887328591-3e277f9473dc?w=1000&q=80&auto=format&fit=crop",
    imageAlt: "Editorial brand identity moodboard and digital studio system",
  },
  {
    id: "social-retention-360",
    step: "06",
    title: "Social Content, Email & 360",
    description:
      "Your entire creative, content, and retention engine under one roof—combining monthly short-form Reels studio production, creator partnerships, automated CRM email flows, and a unified Digital 360 execution pod.",
    theme: "orange",
    tags: [
      { label: "Social & Reels", slug: "social-media" },
      { label: "Email Automation", slug: "email-marketing" },
      { label: "CRM Retention", slug: "email-marketing" },
      { label: "Digital 360 Pod", slug: "digital-360" },
    ],
    ctaLink: "/services/digital-360",
    image:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1200&q=80&auto=format&fit=crop",
    imageAlt: "Creative video production suite and multi-channel growth hub",
  },
];

const AtomicServicesShowcase = () => {
  const { t, l } = useLocale();

  return (
    <section
      id="services-showcase"
      className="py-16 md:py-24 bg-[#FFF6F2]/75 backdrop-blur-[3px] border-t border-border/80"
    >
      <div className="container mx-auto px-6 mb-10 md:mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div className="max-w-2xl">
            <p className="section-label mb-3">{t.sections.servicesEyebrow}</p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
              {t.sections.servicesTitle} {t.sections.servicesHighlight}
            </h2>
          </div>
          <p className="text-muted-foreground text-sm md:text-base max-w-md">
            {t.sections.servicesSub}
          </p>
        </div>

        {/* Slide Jump Anchors */}
        <div className="flex flex-wrap gap-2 pt-2">
          {SERVICE_PILLARS.map((card) => (
            <a
              key={`nav-${card.id}`}
              href={`#service-slide-${card.id}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[3px] bg-white border border-black/10 text-xs font-semibold text-[#1F1E1E] hover:border-[#FC6D3A] hover:text-[#FC6D3A] transition-colors"
            >
              <span className="text-[#FC6D3A]">{card.step}</span>
              <span>{card.title}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Stacked Sticky Service Slides */}
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-14 space-y-6 md:space-y-8">
        {SERVICE_PILLARS.map((card, index) => {
          const isOrange = card.theme === "orange";
          return (
            <div
              key={card.id}
              id={`service-slide-${card.id}`}
              className="lg:sticky scroll-mt-24"
              style={{ top: `${90 + index * 10}px`, zIndex: 10 + index }}
            >
              <div
                className={`rounded-[12px] overflow-hidden shadow-[0_24px_60px_-25px_rgba(0,0,0,0.14)] min-h-[450px] md:min-h-[520px] grid grid-cols-1 lg:grid-cols-12 items-stretch border ${
                  isOrange
                    ? "border-[#e65522]/30 text-white"
                    : "border-[#f3dfd6] text-foreground bg-white"
                }`}
                style={
                  isOrange
                    ? {
                        background:
                          "radial-gradient(at 25% 35%, #ff9366 0%, #FC6D3A 48%, #d44d1a 100%)",
                      }
                    : {
                        background:
                          "radial-gradient(circle at 82% 28%, #FFE7DE 0%, #FFF7F4 48%, #FFFFFF 100%)",
                      }
                }
              >
                {/* Left Content Column (7 cols) */}
                <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-3">
                    <span
                      className={`text-xs font-bold tracking-[0.18em] uppercase ${
                        isOrange ? "text-white/80" : "text-[#FC6D3A]/85"
                      }`}
                    >
                      {card.step} / 0{SERVICE_PILLARS.length}
                    </span>
                  </div>

                  <h3
                    className={`font-display text-3xl md:text-[42px] font-bold leading-tight mb-4 ${
                      isOrange ? "text-white" : "text-[#FC6D3A]"
                    }`}
                  >
                    {card.title}
                  </h3>
                  <p
                    className={`text-sm sm:text-base max-w-[600px] leading-relaxed mb-7 ${
                      isOrange ? "text-white/90" : "text-[#2c2a29]/85"
                    }`}
                  >
                    {card.description}
                  </p>

                  {/* Service Pill Row */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {card.tags.map((tag) => (
                      <Link
                        key={`${card.id}-${tag.label}`}
                        to={l(`/services/${tag.slug}`)}
                        className={`px-3.5 py-2 rounded-[3px] text-[13px] font-semibold transition-opacity hover:opacity-75 ${
                          isOrange
                            ? "bg-white/20 text-white"
                            : "bg-[#FFE7DE] text-[#FC6D3A]"
                        }`}
                      >
                        {tag.label}
                      </Link>
                    ))}
                  </div>

                  <div>
                    <Link
                      to={l(card.ctaLink)}
                      className={`inline-flex items-center justify-center px-6 py-2.5 rounded-[3px] text-[14px] font-bold transition-all ${
                        isOrange
                          ? "bg-white text-[#1F1E1E] hover:bg-[#1F1E1E] hover:text-white"
                          : "bg-[#1F1E1E] text-white hover:bg-[#FC6D3A]"
                      }`}
                    >
                      Learn More
                    </Link>
                  </div>
                </div>

                {/* Right Dark Visual Presentation Frame (5 cols) */}
                <div className="lg:col-span-5 p-3 sm:p-5 lg:p-6 flex items-stretch min-h-[250px] lg:min-h-full">
                  <div className="relative w-full h-full rounded-[10px] overflow-hidden bg-[#0c0d0e] shadow-inner min-h-[250px]">
                    <img
                      src={card.image}
                      alt={card.imageAlt}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15"
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default AtomicServicesShowcase;
