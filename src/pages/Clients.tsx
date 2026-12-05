import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Star } from "lucide-react";
import Layout from "@/components/Layout";
import ClientsMarqueeSection from "@/components/ClientsMarqueeSection";
import CaseStudyCard from "@/components/CaseStudyCard";
import { SeoHead, buildBreadcrumbSchema, buildOrganizationSchema } from "@/lib/seo";
import { CASE_STUDIES } from "@/data/caseStudies";
import { CLIENTS, SITE } from "@/data/site";
import { useLocale } from "@/lib/locale";

const categories = ["All", ...Array.from(new Set(CLIENTS.map((c) => c.category)))];

const ClientsPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const { l } = useLocale();

  const filtered =
    activeCategory === "All"
      ? CLIENTS
      : CLIENTS.filter((c) => c.category === activeCategory);

  const findCaseStudySlug = (clientName: string) =>
    CASE_STUDIES.find(
      (cs) => cs.client.toLowerCase() === clientName.toLowerCase()
    )?.slug;

  return (
    <Layout>
      <SeoHead
        title="Our Clients & Sectors Served | Digital Coyotes"
        description="Explore 28+ brands across healthcare, real estate, fashion, logistics, food & beverage, and technology that partner with Digital Coyotes."
        path="/clients"
        schemas={[
          buildOrganizationSchema(),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Clients", path: "/clients" },
          ]),
        ]}
      />

      {/* 1. Premium Soft-Glow Showcase Hero */}
      <section className="relative w-full overflow-hidden rounded-b-[20px] bg-white pt-10 pb-14 md:pt-14 md:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(at 30% 38%, rgba(252,109,58,0.13) 0%, rgba(252,109,58,0.04) 55%, transparent 100%)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-14">
          {/* Review Bar Eyebrow */}
          <div className="w-fit flex flex-wrap items-center gap-3 px-5 py-2.5 rounded-[5px] bg-[#FC6D3A]/10 backdrop-blur-xl mb-8">
            <div className="flex items-center gap-1" aria-label="Rated 4.9 out of 5">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} className="w-4 h-4 fill-[#FC6D3A] text-[#FC6D3A]" />
              ))}
            </div>
            <span className="text-xs sm:text-sm font-bold text-[#1F1E1E]">
              Trusted by {SITE.stats.clientsCount} Brands · {SITE.stats.googleRating} Partner Rating
            </span>
            <span className="text-xs font-bold tracking-wide text-[#FC6D3A]">
              India · UAE · UK · US
            </span>
          </div>

          {/* 55% Left / 40% Right Asymmetric Hero Split */}
          <div className="flex flex-col lg:flex-row lg:justify-between gap-10 lg:gap-16 items-start mb-12 md:mb-14">
            <div className="lg:w-[55%]">
              <h1 className="font-display font-bold text-4xl sm:text-5xl xl:text-[64px] leading-[1.05] tracking-tight text-[#FC6D3A]">
                Brands that grow with Digital Coyotes
              </h1>
              <p className="font-display font-bold text-2xl lg:text-[32px] leading-[1.12] text-[#1F1E1E] mt-5">
                {SITE.stats.clientsCount} Domestic &amp; {SITE.stats.internationalCount} International Partnerships Since {SITE.stats.foundedYear}
              </p>
            </div>

            <div className="lg:w-[40%]">
              <p className="text-sm sm:text-base text-[#1F1E1E]/85 leading-relaxed mb-8">
                From enterprise logistics corridors and multi-specialty hospitals to high-growth skincare clinics, real estate developers, and D2C storefronts, our Mumbai senior pack builds long-term revenue systems for ambitious brands.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5">
                <Link
                  to={l("/contact#schedule-call")}
                  className="inline-flex items-center justify-center px-8 py-3.5 rounded-[3px] bg-[#1F1E1E] hover:bg-[#FC6D3A] text-white font-bold text-sm transition-colors"
                >
                  Become a Partner
                </Link>
                <Link
                  to={l("/case-studies")}
                  className="inline-flex items-center justify-center px-8 py-3.5 rounded-[3px] bg-[#FAF6F4] hover:bg-[#FFE7DE] border border-[#1F1E1E]/15 text-[#1F1E1E] font-bold text-sm transition-colors"
                >
                  Explore Case Studies
                </Link>
              </div>
            </div>
          </div>

          {/* 4-Column Peach KPI Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            <div className="rounded-[10px] bg-[#FFE7DE]/80 border border-[#FC6D3A]/15 p-6">
              <p className="font-display font-bold text-3xl sm:text-4xl text-[#FC6D3A]" dir="ltr">
                {SITE.stats.clientsCount}
              </p>
              <p className="text-xs sm:text-sm font-semibold text-[#1F1E1E] mt-1.5">
                {SITE.stats.clientsLabel}
              </p>
            </div>
            <div className="rounded-[10px] bg-[#FFE7DE]/80 border border-[#FC6D3A]/15 p-6">
              <p className="font-display font-bold text-3xl sm:text-4xl text-[#FC6D3A]" dir="ltr">
                {SITE.stats.internationalCount}
              </p>
              <p className="text-xs sm:text-sm font-semibold text-[#1F1E1E] mt-1.5">
                {SITE.stats.internationalLabel}
              </p>
            </div>
            <div className="rounded-[10px] bg-[#FFE7DE]/80 border border-[#FC6D3A]/15 p-6">
              <p className="font-display font-bold text-3xl sm:text-4xl text-[#FC6D3A]" dir="ltr">
                {SITE.stats.projectsCount}
              </p>
              <p className="text-xs sm:text-sm font-semibold text-[#1F1E1E] mt-1.5">
                {SITE.stats.projectsLabel}
              </p>
            </div>
            <div className="rounded-[10px] bg-[#FFE7DE]/80 border border-[#FC6D3A]/15 p-6">
              <p className="font-display font-bold text-3xl sm:text-4xl text-[#FC6D3A]" dir="ltr">
                {categories.length - 1}+
              </p>
              <p className="text-xs sm:text-sm font-semibold text-[#1F1E1E] mt-1.5">
                Industries Transformed
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Full-Bleed Warm Botanical Dual Marquee — Large Full-Color Logos */}
      <ClientsMarqueeSection
        title="Partner Roster"
        subtitle="Full-color active & retained partnerships across 12+ industries"
      />

      {/* 3. Filterable Full-Color Partner Directory */}
      <section className="py-16 md:py-24 bg-[#FAF6F4]">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="section-label mb-3">PARTNER DIRECTORY</p>
              <h2 className="font-display font-bold text-3xl sm:text-5xl text-[#1F1E1E]">
                Brands by <span className="text-[#FC6D3A]">industry vertical</span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#1F1E1E]/70 max-w-md">
              Select a category below to filter our partner brands or open detailed performance case studies.
            </p>
          </div>

          {/* Desktop Category Pills */}
          <div className="hidden md:flex flex-wrap gap-2 mb-12">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2.5 rounded-[2px] text-[13px] font-bold border transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#1F1E1E] text-white border-[#1F1E1E]"
                      : "bg-white text-[#1F1E1E] border-[#1F1E1E]/15 hover:border-[#FC6D3A] hover:text-[#FC6D3A]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Mobile Category Select */}
          <div className="md:hidden mb-8">
            <label className="sr-only" htmlFor="mobile-client-sector-select">
              Filter clients by industry
            </label>
            <select
              id="mobile-client-sector-select"
              value={activeCategory}
              onChange={(e) => setActiveCategory(e.target.value)}
              className="w-full py-3 px-4 rounded-[2px] bg-[#1F1E1E] text-white text-sm font-bold border border-[#1F1E1E]"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filtered.map((client) => {
              const caseSlug = findCaseStudySlug(client.name);
              const cardContent = (
                <>
                  <div className="relative h-36 sm:h-40 p-6 bg-white flex items-center justify-center border-b border-black/[0.06]">
                    {caseSlug && (
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-[2px] bg-[#FC6D3A] text-white text-[10px] font-bold uppercase tracking-wider">
                        Case Study
                      </span>
                    )}
                    <img
                      src={client.image}
                      alt={`${client.name} logo`}
                      className="max-h-20 sm:max-h-24 max-w-[180px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  <div className="px-5 py-4 bg-[#FFFBF9] flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-display font-bold text-sm text-[#1F1E1E] truncate">
                        {client.name}
                      </p>
                      <span className="inline-block mt-1 px-2.5 py-0.5 rounded-[2px] bg-[#FFE7DE] text-[#FC6D3A] text-[11px] font-bold">
                        {client.category}
                      </span>
                    </div>
                    {caseSlug && (
                      <ArrowUpRight className="w-4 h-4 text-[#FC6D3A] shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    )}
                  </div>
                </>
              );

              return caseSlug ? (
                <Link
                  key={client.name}
                  to={l(`/case-studies/${caseSlug}`)}
                  className="group rounded-[12px] bg-white border border-black/10 hover:border-[#FC6D3A] hover:-translate-y-1 hover:shadow-[0_22px_45px_-20px_rgba(252,109,58,0.3)] transition-all duration-300 overflow-hidden flex flex-col justify-between"
                >
                  {cardContent}
                </Link>
              ) : (
                <div
                  key={client.name}
                  className="group rounded-[12px] bg-white border border-black/10 hover:border-[#FC6D3A]/60 hover:-translate-y-1 hover:shadow-[0_20px_40px_-22px_rgba(0,0,0,0.16)] transition-all duration-300 overflow-hidden flex flex-col justify-between"
                >
                  {cardContent}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Dark Featured Client Case Studies Showcase */}
      <section className="bg-[#FAF6F4] pb-16">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-14">
          <div className="rounded-[20px] bg-[#121213] text-white p-7 sm:p-12 lg:p-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="section-label mb-3">FEATURED OUTCOMES</p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[48px] leading-tight text-white">
                  Inside our flagship client engagements
                </h2>
              </div>
              <Link
                to={l("/case-studies")}
                className="inline-flex items-center justify-center px-6 py-3 rounded-[3px] bg-white hover:bg-[#FC6D3A] text-[#1F1E1E] hover:text-white font-bold text-sm transition-colors shrink-0"
              >
                All Case Studies
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CASE_STUDIES.map((cs) => (
                <CaseStudyCard key={cs.slug} study={cs} showHoverCta />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Bottom Partner CTA Section */}
      <section
        className="py-16 md:py-24 rounded-t-[20px] text-center"
        style={{
          background: "linear-gradient(to bottom, #FFE7DE 0%, #FAFAFA 100%)",
        }}
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-14">
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[48px] leading-tight text-[#FC6D3A] mb-4">
            Ready to grow alongside {SITE.stats.clientsCount} brands?
          </h2>
          <p className="text-sm sm:text-base text-[#1F1E1E]/80 max-w-xl mx-auto mb-8 leading-relaxed">
            Review our verified campaign work or schedule a strategy session with founder {SITE.founder.name} and our Mumbai team.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to={l("/contact#schedule-call")}
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-[3px] bg-[#1F1E1E] hover:bg-[#FC6D3A] text-white font-bold text-sm transition-colors"
            >
              Book A Free Consultation
            </Link>
            <Link
              to={l("/case-studies")}
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-[3px] bg-white border border-black/15 hover:border-[#FC6D3A] text-[#1F1E1E] font-bold text-sm transition-colors"
            >
              Explore Case Studies
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ClientsPage;
