import { Link } from "react-router-dom";
import { useLocale } from "@/lib/locale";

interface ServicePillarCard {
  id: string;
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
    title: "Websites & Apps",
    description:
      "We build fast, conversion-oriented websites, e-commerce stores, and scalable digital experiences across React, Next.js, Shopify, and WordPress. From UI/UX strategy to launch, our team pairs brand clarity with technical SEO and measurable growth.",
    theme: "light",
    tags: [
      { label: "Web Design & Dev", slug: "website-design" },
      { label: "E-Commerce & Shopify", slug: "ecommerce" },
      { label: "Branding", slug: "branding" },
      { label: "Logos & Identity", slug: "branding" },
    ],
    ctaLink: "/services/website-design",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80&auto=format&fit=crop",
    imageAlt: "Modern dark laptop coding and conversion web interface showcase",
  },
  {
    id: "search-paid-media",
    title: "Search, AEO & Paid Ads",
    description:
      "We turn high-intent search and social attention into qualified pipeline—combining technical SEO, ChatGPT/Gemini answer engine optimization, disciplined Google Ads search capture, and high-converting Meta Reels & WhatsApp funnels.",
    theme: "orange",
    tags: [
      { label: "SEO", slug: "seo" },
      { label: "AEO & GEO", slug: "aeo-geo" },
      { label: "Google Ads", slug: "google-ads" },
      { label: "Meta Ads", slug: "meta-ads" },
    ],
    ctaLink: "/services/seo",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80&auto=format&fit=crop",
    imageAlt: "Dark live search attribution and conversion analytics dashboard",
  },
  {
    id: "social-retention-360",
    title: "Social, Email & Digital 360",
    description:
      "Your entire growth pod aligned under one execution rhythm—combining short-form studio content, creator campaigns, automated lifecycle email retention, and continuous landing page optimization built to compound LTV.",
    theme: "light",
    tags: [
      { label: "Social Media & Reels", slug: "social-media" },
      { label: "Email Marketing", slug: "email-marketing" },
      { label: "Digital 360", slug: "digital-360" },
    ],
    ctaLink: "/services/digital-360",
    image:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1200&q=80&auto=format&fit=crop",
    imageAlt: "Creative video production suite and campaign launch control board",
  },
];

const AtomicServicesShowcase = () => {
  const { t, l } = useLocale();

  return (
    <section className="py-16 md:py-24 bg-[#FFF6F2]/70 backdrop-blur-[3px] border-t border-border/80">
      <div className="container mx-auto px-6 mb-10 md:mb-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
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
      </div>

      {/* Atomic Digital Marketing stacked showcase cards */}
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-14 space-y-6 md:space-y-8">
        {SERVICE_PILLARS.map((card, index) => {
          const isOrange = card.theme === "orange";
          return (
            <div
              key={card.id}
              className="lg:sticky"
              style={{ top: `${96 + index * 20}px`, zIndex: 10 + index }}
            >
              <div
                className={`rounded-[12px] overflow-hidden shadow-[0_24px_60px_-25px_rgba(0,0,0,0.14)] min-h-[480px] md:min-h-[560px] grid grid-cols-1 lg:grid-cols-12 items-stretch border ${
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
                <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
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
                <div className="lg:col-span-5 p-3 sm:p-5 lg:p-6 flex items-stretch min-h-[260px] lg:min-h-full">
                  <div className="relative w-full h-full rounded-[10px] overflow-hidden bg-[#0c0d0e] shadow-inner min-h-[260px]">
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
