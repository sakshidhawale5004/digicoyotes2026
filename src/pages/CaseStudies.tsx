import Layout from "@/components/Layout";
import { SeoHead, buildBreadcrumbSchema, buildOrganizationSchema } from "@/lib/seo";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, CheckCircle2, Filter } from "lucide-react";
import { useState } from "react";
import { CASE_STUDIES } from "@/data/caseStudies";
import { INDUSTRIES_LIST } from "@/data/industries";
import { IndustryIcon } from "@/components/IndustryIcon";
import { SITE } from "@/data/site";
import { useLocale } from "@/lib/locale";

const industryFilters = ["All", ...Array.from(new Set(CASE_STUDIES.map((c) => c.industry)))];
const serviceFilters = ["All", ...Array.from(new Set(CASE_STUDIES.flatMap((c) => c.services)))];

const CaseStudies = () => {
  const { t, l } = useLocale();
  const [selectedIndustry, setSelectedIndustry] = useState("All");
  const [selectedService, setSelectedService] = useState("All");

  const filtered = CASE_STUDIES.filter((cs) => {
    const matchIndustry = selectedIndustry === "All" || cs.industry === selectedIndustry;
    const matchService = selectedService === "All" || cs.services.includes(selectedService);
    return matchIndustry && matchService;
  });

  return (
    <Layout>
      <SeoHead
        title="Case Studies & Client Results | Digital Coyotes"
        description="Explore verified client case studies from Digital Coyotes across logistics, healthcare, beauty, and real estate in India and UAE."
        path="/case-studies"
        schemas={[
          buildOrganizationSchema(),
          buildBreadcrumbSchema([
            { name: t.nav.home, path: l("/") },
            { name: t.nav.caseStudies, path: l("/case-studies") },
          ]),
        ]}
      />

      {/* Editorial Hero */}
      <section className="bg-[#0a0a0a] text-white py-16 md:py-24 border-b border-white/10">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <nav aria-label="Breadcrumb" className="text-xs text-white/60 mb-4">
                <Link to={l("/")} className="hover:text-primary">{t.nav.home}</Link> /{" "}
                <span className="text-white">{t.nav.caseStudies}</span>
              </nav>
              <p className="section-label mb-3">{t.sections.caseStudiesEyebrow}</p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight">
                Proven results across <span className="text-gradient-orange">search, paid media &amp; web</span>
              </h1>
              <p className="text-white/75 text-base md:text-lg mt-5 leading-relaxed max-w-2xl">
                Filter our client engagements by industry or service to see the exact challenges solved, tactics deployed, and measurable pipeline delivered.
              </p>
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
                <p className="font-display text-3xl font-extrabold text-primary">{SITE.stats.projectsCount}</p>
                <p className="text-xs text-white/70 mt-1">{t.proof.projectsLabel}</p>
              </div>
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
                <p className="font-display text-3xl font-extrabold text-primary">{SITE.stats.clientsCount}</p>
                <p className="text-xs text-white/70 mt-1">{t.proof.clientsLabel}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar + Case Study Cards */}
      <section className="py-16 md:py-20 bg-[#f8f7f5]">
        <div className="container mx-auto px-6">
          <div className="rounded-3xl bg-white border border-border p-6 mb-10 space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground mr-2">
                <Filter className="w-3.5 h-3.5 text-primary" /> Industry:
              </span>
              {industryFilters.map((ind) => (
                <button
                  key={ind}
                  type="button"
                  onClick={() => setSelectedIndustry(ind)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                    selectedIndustry === ind
                      ? "bg-primary text-white border-primary"
                      : "bg-[#FFF8F4] text-foreground/80 border-primary/15 hover:border-primary/50"
                  }`}
                >
                  {ind}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-border/60">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground mr-2">
                Service:
              </span>
              {serviceFilters.map((srv) => (
                <button
                  key={srv}
                  type="button"
                  onClick={() => setSelectedService(srv)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                    selectedService === srv
                      ? "bg-[#0a0a0a] text-white border-[#0a0a0a]"
                      : "bg-[#f8f7f5] text-foreground/80 border-border hover:border-foreground/40"
                  }`}
                >
                  {srv}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-border">
              <p className="font-display font-semibold text-lg mb-3">
                No case studies match that exact filter combination.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedIndustry("All");
                  setSelectedService("All");
                }}
                className="px-5 py-2.5 rounded-full bg-primary text-white text-xs font-semibold"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              {filtered.map((cs) => (
                <article
                  key={cs.slug}
                  className="group rounded-3xl border border-border bg-white overflow-hidden flex flex-col justify-between hover:border-primary/50 hover:shadow-xl transition-all"
                >
                  <div>
                    <div className="aspect-[16/9] overflow-hidden border-b border-border bg-muted">
                      <img
                        src={cs.coverImage}
                        alt={cs.coverAlt}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                    <div className="p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                      <div className="h-12 w-36 flex items-center bg-[#f8f7f5] px-3 rounded-xl border border-border/60">
                        <img
                          src={cs.logo}
                          alt={cs.client}
                          className="max-h-9 max-w-full object-contain mix-blend-multiply"
                          loading="lazy"
                        />
                      </div>
                      <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[#FFF7F2] border border-primary/15 text-foreground">
                        {cs.countryFlag} {cs.industry} · {cs.market}
                      </span>
                    </div>

                    <div className="p-5 rounded-2xl bg-[#FFF8F4] border border-primary/10 mb-6">
                      <p className="font-display text-4xl font-extrabold text-primary mb-1" dir="ltr">
                        {cs.headlineMetric}
                      </p>
                      <p className="text-sm font-semibold text-foreground">{cs.headlineLabel}</p>
                    </div>

                    <h2 className="font-display text-2xl font-bold text-foreground group-hover:text-primary transition-colors mb-3">
                      <Link to={l(`/case-studies/${cs.slug}`)}>{cs.client}</Link>
                    </h2>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                      {cs.summary}
                    </p>

                    <div className="grid grid-cols-3 gap-3 mb-6">
                      {cs.results.map((r) => (
                        <div key={r.label} className="p-3 rounded-xl bg-[#f8f7f5] border border-border/60">
                          <p className="font-display font-bold text-base text-foreground" dir="ltr">
                            {r.value}
                          </p>
                          <p className="text-[11px] text-muted-foreground leading-tight mt-0.5">
                            {r.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {cs.services.map((srv) => (
                        <span
                          key={srv}
                          className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1 rounded-full bg-[#f8f7f5] border border-border text-foreground/80"
                        >
                          <CheckCircle2 className="w-3 h-3 text-primary" /> {srv}
                        </span>
                      ))}
                    </div>
                  </div>
                  </div>

                  <Link
                    to={l(`/case-studies/${cs.slug}`)}
                    className="px-8 py-4 bg-[#f8f7f5] group-hover:bg-primary group-hover:text-white border-t border-border flex items-center justify-between text-sm font-semibold text-foreground transition-colors"
                  >
                    <span>
                      {t.sections.readCaseStudy} ({cs.timeline})
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Explore Industries Strip */}
      <section className="py-16 bg-white border-t border-border">
        <div className="container mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <p className="section-label mb-2">{t.sections.industriesEyebrow}</p>
              <h2 className="font-display text-2xl md:text-3xl font-bold">
                Explore sector playbooks across <span className="text-gradient-orange">23 industries</span>
              </h2>
            </div>
            <Link to={l("/industries")} className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1">
              View all industries <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {INDUSTRIES_LIST.slice(0, 12).map((ind) => (
              <Link
                key={ind.slug}
                to={l(`/industries/${ind.slug}`)}
                className="flex items-center gap-2.5 p-3.5 rounded-xl bg-[#FFF8F4] border border-primary/10 hover:border-primary/40 text-xs font-semibold text-foreground hover:text-primary transition-colors"
              >
                <IndustryIcon icon={ind.icon} className="w-4 h-4 text-primary shrink-0" />
                <span className="truncate">{ind.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default CaseStudies;
