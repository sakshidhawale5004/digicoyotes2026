import Layout from "@/components/Layout";
import { SeoHead, buildBreadcrumbSchema, buildOrganizationSchema } from "@/lib/seo";
import { Link } from "react-router-dom";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { CASE_STUDIES } from "@/data/caseStudies";
import { useLocale } from "@/lib/locale";

const CaseStudies = () => {
  const { t, l } = useLocale();
  return (
    <Layout>
      <SeoHead
        title="Case Studies & Client Results | Digital Coyotes"
        description="Explore real client case studies from Digital Coyotes across logistics, healthcare, skincare, and real estate in India and the UAE."
        path="/case-studies"
        schemas={[
          buildOrganizationSchema(),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Case Studies", path: "/case-studies" },
          ]),
        ]}
      />

      <section className="bg-[#0a0a0a] text-white py-16 md:py-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <nav aria-label="Breadcrumb" className="text-xs text-white/60 mb-4">
            <Link to={l("/")} className="hover:text-primary">{t.nav.home}</Link> / <span className="text-white">{t.nav.caseStudies}</span>
          </nav>
          <p className="section-label mb-3">{t.sections.caseStudiesEyebrow}</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight">
            {t.sections.caseStudiesTitle}{" "}
            <span className="text-gradient-orange">{t.sections.caseStudiesHighlight}</span>
          </h1>
          <p className="text-white/75 text-base md:text-lg mt-5 leading-relaxed">
            How we combine high-converting websites, SEO/AEO, and disciplined paid media across healthcare, B2B logistics, real estate, and consumer brands.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {CASE_STUDIES.map((cs) => (
              <Link
                key={cs.slug}
                to={l(`/case-studies/${cs.slug}`)}
                className="group rounded-3xl border border-border bg-[#f8f7f5]/50 hover:bg-white p-8 flex flex-col justify-between hover:border-primary/50 hover:shadow-xl transition-all"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                    <div className="h-12 w-32 flex items-center">
                      <img
                        src={cs.logo}
                        alt={cs.client}
                        className="max-h-11 max-w-full object-contain mix-blend-multiply"
                        loading="lazy"
                      />
                    </div>
                    <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white border border-border text-foreground">
                      {cs.countryFlag} {cs.industry} · {cs.market}
                    </span>
                  </div>

                  <p className="font-display text-4xl font-extrabold text-primary mb-1">
                    {cs.headlineMetric}
                  </p>
                  <p className="text-sm font-semibold text-foreground mb-4">{cs.headlineLabel}</p>

                  <h2 className="font-display text-2xl font-bold text-foreground group-hover:text-primary transition-colors mb-3">
                    {cs.client}
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">{cs.summary}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {cs.services.map((srv) => (
                      <span
                        key={srv}
                        className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1 rounded-full bg-white border border-border text-foreground/80"
                      >
                        <CheckCircle2 className="w-3 h-3 text-primary" /> {srv}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-border flex items-center justify-between text-sm font-semibold text-foreground group-hover:text-primary">
                  <span>View full breakdown ({cs.timeline})</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default CaseStudies;
