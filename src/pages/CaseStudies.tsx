import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUp, Star } from "lucide-react";
import Layout from "@/components/Layout";
import CaseStudyCard from "@/components/CaseStudyCard";
import { SeoHead, buildBreadcrumbSchema, buildOrganizationSchema } from "@/lib/seo";
import { CASE_STUDIES } from "@/data/caseStudies";
import { SITE } from "@/data/site";
import { useLocale } from "@/lib/locale";

const SERVICE_FILTER_OPTIONS = [
  { id: "All Case Studies", label: "All Case Studies" },
  { id: "Website Design & Development", label: "Website & Apps" },
  { id: "SEO & AEO", label: "SEO & AEO" },
  { id: "Google Ads", label: "Google Ads" },
  { id: "Meta Ads", label: "Meta Ads" },
  { id: "Social Media", label: "Social Media" },
  { id: "Landing Page Optimization", label: "CRO & Funnels" },
];

const CaseStudies = () => {
  const { t, l } = useLocale();
  const [activeService, setActiveService] = useState("All Case Studies");
  const [quoteIdx, setQuoteIdx] = useState(0);

  const filtered = CASE_STUDIES.filter((cs) => {
    if (activeService === "All Case Studies") return true;
    return cs.services.some(
      (s) => s === activeService || s.toLowerCase().includes(activeService.toLowerCase())
    );
  });

  const activeQuoteStudy = CASE_STUDIES[quoteIdx % CASE_STUDIES.length];

  return (
    <Layout>
      <SeoHead
        title="Digital Marketing Case Studies | SEO, Web & Performance | Digital Coyotes"
        description="Explore verified digital marketing case studies from Digital Coyotes across web design, SEO & AEO, Google Ads, and Meta Ads for growing brands."
        path="/case-studies"
        schemas={[
          buildOrganizationSchema(),
          buildBreadcrumbSchema([
            { name: t.nav.home, path: l("/") },
            { name: t.nav.caseStudies, path: l("/case-studies") },
          ]),
        ]}
      />

      {/* 1. Hero Header — White Soft-Glow Rounded-Bottom Showcase (Atomic replica) */}
      <section className="relative w-full overflow-hidden rounded-b-[20px] bg-white pt-10 pb-14 md:pt-14 md:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(at 30% 40%, rgba(252,109,58,0.13) 0%, rgba(252,109,58,0.04) 55%, transparent 100%)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-14">
          {/* Review Eyebrow Pill */}
          <div className="w-fit flex flex-wrap items-center gap-3 px-5 py-2.5 rounded-[5px] bg-[#FC6D3A]/10 backdrop-blur-xl mb-8">
            <div className="flex items-center gap-1" aria-label="Rated 4.9 out of 5">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} className="w-4 h-4 fill-[#FC6D3A] text-[#FC6D3A]" />
              ))}
            </div>
            <span className="text-xs sm:text-sm font-bold text-[#1F1E1E]">
              Rated {SITE.stats.googleRating} Across {SITE.stats.clientsCount} Brand Partners
            </span>
            <span className="text-xs font-bold tracking-wide text-[#FC6D3A]">
              Google · Meta · Shopify
            </span>
          </div>

          {/* 55% Left / 40% Right Asymmetric Hero Split */}
          <div className="flex flex-col lg:flex-row lg:justify-between gap-10 lg:gap-16 items-start">
            <div className="lg:w-[55%]">
              <h1 className="font-display font-bold text-4xl sm:text-5xl xl:text-[64px] leading-[1.05] tracking-tight text-[#FC6D3A]">
                Digital marketing case studies
              </h1>
              <p className="font-display font-bold text-2xl lg:text-[32px] leading-[1.12] text-[#1F1E1E] mt-5">
                Delivering Amazing Results for Remarkable Businesses
              </p>
            </div>

            <div className="lg:w-[40%]">
              <p className="text-sm sm:text-base text-[#1F1E1E]/85 leading-relaxed mb-8">
                From conversion web architecture for{" "}
                <Link
                  to={l("/case-studies/athena-global-logistics")}
                  className="underline font-medium hover:text-[#FC6D3A] transition-colors"
                >
                  Athena Global Logistics
                </Link>{" "}
                and paid social consultation sprints for{" "}
                <Link
                  to={l("/case-studies/dermatiqua")}
                  className="underline font-medium hover:text-[#FC6D3A] transition-colors"
                >
                  Dermatiqua
                </Link>{" "}
                to buyer acquisition for{" "}
                <Link
                  to={l("/case-studies/trillium-real-estate")}
                  className="underline font-medium hover:text-[#FC6D3A] transition-colors"
                >
                  Trillium Real Estate
                </Link>{" "}
                and patient growth for{" "}
                <Link
                  to={l("/case-studies/shree-hospital")}
                  className="underline font-medium hover:text-[#FC6D3A] transition-colors"
                >
                  Shree Hospital
                </Link>
                , explore how we ship measurable pipeline.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5">
                <Link
                  to={l("/contact#schedule-call")}
                  className="inline-flex items-center justify-center px-8 py-3.5 rounded-[3px] bg-[#1F1E1E] hover:bg-[#FC6D3A] text-white font-bold text-sm transition-colors"
                >
                  Book A Free Consultation
                </Link>
                <Link
                  to={l("/about")}
                  className="inline-flex items-center justify-center px-8 py-3.5 rounded-[3px] bg-[#FAF6F4] hover:bg-[#FFE7DE] border border-[#1F1E1E]/15 text-[#1F1E1E] font-bold text-sm transition-colors"
                >
                  Learn More About Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Horizontal Service Filter Bar & 2-Column Dark Case Study Cards */}
      <section className="bg-[#FAF6F4] py-12 md:py-16">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-14">
          {/* Desktop Equal-Width Rectangular Tabs */}
          <nav
            aria-label="Case studies by service"
            className="hidden md:flex items-center gap-2 mb-12"
          >
            {SERVICE_FILTER_OPTIONS.map((opt) => {
              const isActive = activeService === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setActiveService(opt.id)}
                  className={`flex-1 py-3 px-3 rounded-[2px] text-[13px] font-bold border whitespace-nowrap text-center transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-[#1F1E1E] text-white border-[#1F1E1E]"
                      : "bg-transparent text-[#1F1E1E] border-[#1F1E1E]/20 hover:border-[#FC6D3A] hover:text-[#FC6D3A]"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </nav>

          {/* Mobile Select Control */}
          <div className="md:hidden mb-8">
            <label className="sr-only" htmlFor="mobile-case-study-filter">
              Filter case studies by service
            </label>
            <select
              id="mobile-case-study-filter"
              value={activeService}
              onChange={(e) => setActiveService(e.target.value)}
              className="w-full py-3 px-4 rounded-[2px] bg-[#1F1E1E] text-white text-sm font-bold border border-[#1F1E1E]"
            >
              {SERVICE_FILTER_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-16 rounded-[10px] bg-white border border-border">
              <p className="font-display font-semibold text-lg mb-4">
                No case studies match that filter.
              </p>
              <button
                type="button"
                onClick={() => setActiveService("All Case Studies")}
                className="px-7 py-3 rounded-[3px] bg-[#1F1E1E] text-white text-sm font-bold"
              >
                Show All Case Studies
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filtered.map((cs) => (
                <CaseStudyCard key={cs.slug} study={cs} showHoverCta />
              ))}
            </div>
          )}

          {/* 3. Dark Rounded Testimonials Block ("What Our Clients Say About Us") */}
          <div className="mt-16 md:mt-20 rounded-[20px] bg-[#121213] text-white p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div>
                <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[48px] leading-[1.08] text-white">
                  What Our Clients Say About Us
                </h2>
                <p className="mt-4 text-sm sm:text-base text-white/65 leading-relaxed max-w-md">
                  Verified perspective from founders and marketing leads we partner with across India, UAE, UK, and US.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Previous client testimonial"
                  onClick={() =>
                    setQuoteIdx((i) => (i - 1 + CASE_STUDIES.length) % CASE_STUDIES.length)
                  }
                  className="w-12 h-12 rounded-full border border-white/35 hover:border-[#FC6D3A] hover:bg-[#FC6D3A] flex items-center justify-center transition-colors"
                >
                  <ArrowUp className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next client testimonial"
                  onClick={() => setQuoteIdx((i) => (i + 1) % CASE_STUDIES.length)}
                  className="w-12 h-12 rounded-full border border-white/35 hover:border-[#FC6D3A] hover:bg-[#FC6D3A] flex items-center justify-center transition-colors"
                >
                  <ArrowDown className="w-5 h-5" />
                </button>
                <span className="ml-2 text-xs font-semibold text-white/55">
                  0{(quoteIdx % CASE_STUDIES.length) + 1} / 0{CASE_STUDIES.length}
                </span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[12px] bg-white/[0.06] border border-white/10 p-7 sm:p-10 space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} className="w-4 h-4 fill-[#FC6D3A] text-[#FC6D3A]" />
                    ))}
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#FC6D3A]">
                    {activeQuoteStudy.industry}
                  </span>
                </div>

                <blockquote className="font-display text-lg sm:text-2xl font-normal leading-relaxed text-white">
                  &ldquo;{activeQuoteStudy.quote.text}&rdquo;
                </blockquote>

                <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="h-11 px-3 rounded-lg bg-white flex items-center justify-center">
                      <img
                        src={activeQuoteStudy.logo}
                        alt={activeQuoteStudy.client}
                        className="max-h-7 max-w-[96px] object-contain"
                      />
                    </div>
                    <div>
                      <p className="font-display font-bold text-sm text-white">
                        {activeQuoteStudy.quote.author}
                      </p>
                      <p className="text-xs text-white/60">{activeQuoteStudy.quote.role}</p>
                    </div>
                  </div>
                  <Link
                    to={l(`/case-studies/${activeQuoteStudy.slug}`)}
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-[3px] bg-white hover:bg-[#FC6D3A] text-black hover:text-white font-bold text-xs transition-colors"
                  >
                    Read Case Study
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Peach-Gradient Statistics Section ("Statistics that Define Digital Coyotes") */}
      <section
        className="py-16 md:py-24 rounded-t-[20px]"
        style={{
          background: "linear-gradient(to bottom, #FFE7DE 0%, #FAFAFA 100%)",
        }}
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-14 text-center">
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[48px] text-[#FC6D3A] mb-12">
            Statistics that Define Digital Coyotes
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-[10px] bg-[#FFE7DE] border border-[#FC6D3A]/15 p-10">
              <p className="font-display font-bold text-4xl sm:text-[44px] text-[#FC6D3A] leading-none" dir="ltr">
                {SITE.stats.projectsCount}
              </p>
              <p className="text-sm sm:text-base font-medium text-[#1F1E1E] mt-3">
                Websites, Brands &amp; Growth Campaigns Shipped
              </p>
            </div>
            <div className="rounded-[10px] bg-[#FFE7DE] border border-[#FC6D3A]/15 p-10">
              <p className="font-display font-bold text-4xl sm:text-[44px] text-[#FC6D3A] leading-none" dir="ltr">
                {SITE.stats.clientsCount}
              </p>
              <p className="text-sm sm:text-base font-medium text-[#1F1E1E] mt-3">
                Brand Partners Across India, UAE, UK &amp; US
              </p>
            </div>
            <div className="rounded-[10px] bg-[#FFE7DE] border border-[#FC6D3A]/15 p-10">
              <p className="font-display font-bold text-4xl sm:text-[44px] text-[#FC6D3A] leading-none" dir="ltr">
                {SITE.stats.experienceYears}
              </p>
              <p className="text-sm sm:text-base font-medium text-[#1F1E1E] mt-3">
                Years Leading Search, Paid Media &amp; Web Engineering
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm font-bold text-[#1F1E1E]/75">
            {["Google Search & PMax", "Meta Business & CAPI", "Shopify & WooCommerce", "AEO & GEO Ready"].map(
              (badge) => (
                <span
                  key={badge}
                  className="px-5 py-2.5 rounded-[4px] bg-white/80 border border-black/10"
                >
                  {badge}
                </span>
              )
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default CaseStudies;
