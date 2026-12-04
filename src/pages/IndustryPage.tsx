import Layout from "@/components/Layout";
import {
  SeoHead,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildOrganizationSchema,
} from "@/lib/seo";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, ChevronDown, AlertCircle, BarChart3 } from "lucide-react";
import { useState } from "react";
import { getIndustryBySlug, INDUSTRIES_LIST } from "@/data/industries";
import { useLocale } from "@/lib/locale";

const IndustryPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const industry = getIndustryBySlug(slug);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { t, l } = useLocale();

  if (!industry) {
    return (
      <Layout>
        <SeoHead
          title="Industry Not Found | Digital Coyotes"
          description="Explore specialized digital marketing, SEO, and web design solutions across 23 industries."
          path={`/industries/${slug ?? ""}`}
          noindex
        />
        <section className="bg-[#0a0a0a] py-28 text-center text-white">
          <div className="container mx-auto px-6">
            <h1 className="font-display text-4xl font-bold">Industry page not found</h1>
            <Link
              to={l("/industries")}
              className="mt-6 inline-flex px-6 py-3 rounded-full bg-primary text-white font-semibold"
            >
              Explore All 23 Industries
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  const canonicalPath = `/industries/${industry.slug}`;

  return (
    <Layout>
      <SeoHead
        title={industry.metaTitle}
        description={industry.metaDescription}
        path={canonicalPath}
        schemas={[
          buildOrganizationSchema(),
          buildBreadcrumbSchema([
            { name: t.nav.home, path: l("/") },
            { name: t.nav.industries, path: l("/industries") },
            { name: industry.name, path: l(canonicalPath) },
          ]),
          buildFaqSchema(industry.faqs),
        ]}
      />

      {/* Hero */}
      <section className="bg-[#0a0a0a] text-white py-16 md:py-22 border-b border-white/10">
        <div className="container mx-auto px-6 max-w-5xl">
          <nav aria-label="Breadcrumb" className="text-xs text-white/60 mb-4">
            <Link to={l("/")} className="hover:text-primary">{t.nav.home}</Link> /{" "}
            <Link to={l("/industries")} className="hover:text-primary">{t.nav.industries}</Link> /{" "}
            <span className="text-white">{industry.name}</span>
          </nav>
          <p className="section-label mb-3">{industry.name.toUpperCase()} MARKETING</p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
            {industry.h1}
          </h1>
          <p className="mt-6 text-base md:text-lg text-white/85 leading-relaxed bg-white/5 border border-white/10 rounded-2xl p-6">
            {industry.answerFirst}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to={l("/contact")}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary text-white font-semibold hover:opacity-90"
            >
              {t.nav.bookCall} <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to={l("/case-studies")}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/25 text-white font-semibold hover:border-white/50"
            >
              {t.nav.caseStudies}
            </Link>
          </div>
        </div>
      </section>

      {/* KPI Strip */}
      <section className="py-10 bg-white border-b border-border">
        <div className="container mx-auto px-6 max-w-5xl grid sm:grid-cols-3 gap-6">
          {industry.kpis.map((k) => (
            <div key={k.label} className="p-6 rounded-2xl bg-[#FFF8F4] border border-primary/15">
              <div className="flex items-center gap-2 text-primary font-display text-2xl font-extrabold">
                <BarChart3 className="w-5 h-5" />
                <span>{k.metric}</span>
              </div>
              <p className="text-sm font-medium text-foreground/80 mt-1">{k.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Challenges & Playbook */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-5xl grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <p className="section-label mb-3">THE BOTTLENECKS</p>
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
              Common {industry.name} growth challenges
            </h2>
            <div className="space-y-4">
              {industry.challenges.map((c) => (
                <div key={c} className="flex items-start gap-3 p-4 rounded-2xl bg-[#f8f7f5] border border-border">
                  <AlertCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <p className="text-sm text-foreground/85 leading-relaxed">{c}</p>
                </div>
              ))}
            </div>

            {industry.relatedClients && (
              <div className="mt-8 p-5 rounded-2xl bg-[#FFF8F4] border border-primary/20">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">
                  Experience in this sector
                </p>
                <p className="text-sm font-medium text-foreground">
                  {industry.relatedClients.join(" · ")}
                </p>
              </div>
            )}
          </div>

          <div className="md:col-span-7">
            <p className="section-label mb-3">OUR PLAYBOOK</p>
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
              How we grow {industry.name} brands
            </h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {industry.strategies.map((st) => (
                <div key={st.title} className="p-6 rounded-2xl border border-border bg-[#f8f7f5]/60">
                  <CheckCircle2 className="w-5 h-5 text-primary mb-3" />
                  <h3 className="font-display font-bold text-lg text-foreground mb-2">{st.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{st.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                Recommended Services for {industry.name}
              </p>
              <div className="flex flex-wrap gap-3">
                {industry.recommendedServices.map((srv) => (
                  <Link
                    key={srv.slug}
                    to={l(`/services/${srv.slug}`)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-white hover:border-primary text-sm font-semibold text-foreground hover:text-primary transition-colors"
                  >
                    {srv.label} <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industry FAQs */}
      <section className="py-20 bg-[#f8f7f5] border-t border-border">
        <div className="container mx-auto px-6 max-w-4xl">
          <p className="section-label text-center mb-3">FAQ</p>
          <h2 className="font-display text-3xl font-bold text-center mb-10">
            {industry.name} <span className="text-gradient-orange">questions</span>
          </h2>
          <div className="space-y-3">
            {industry.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="rounded-2xl bg-white border border-border overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 text-start flex items-center justify-between gap-4 font-display font-semibold text-base text-foreground hover:text-primary"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 shrink-0 transition-transform ${isOpen ? "rotate-180 text-primary" : ""}`} />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-4 border-t border-border/60 text-sm text-muted-foreground leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Other Industries */}
      <section className="py-16 bg-white border-t border-border">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-2xl font-bold">Other Industries We Serve</h2>
            <Link to={l("/industries")} className="text-sm font-semibold text-primary hover:underline">
              View all 23 industries →
            </Link>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {INDUSTRIES_LIST.filter((i) => i.slug !== industry.slug).map((item) => (
              <Link
                key={item.slug}
                to={l(`/industries/${item.slug}`)}
                className="px-4 py-2 rounded-full border border-border bg-[#FFF8F4] hover:border-primary text-xs font-semibold text-foreground hover:text-primary transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default IndustryPage;
