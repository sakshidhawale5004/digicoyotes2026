import Layout from "@/components/Layout";
import { SeoHead, buildBreadcrumbSchema, buildOrganizationSchema } from "@/lib/seo";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, Quote } from "lucide-react";
import { CASE_STUDIES } from "@/data/caseStudies";
import { useLocale } from "@/lib/locale";

const CaseStudyDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const { t, l } = useLocale();
  const study = CASE_STUDIES.find((c) => c.slug === slug);

  if (!study) {
    return (
      <Layout>
        <SeoHead
          title="Case Study Not Found | Digital Coyotes"
          description="Requested case study was not found."
          path={`/case-studies/${slug ?? ""}`}
          noindex
        />
        <section className="py-28 bg-[#0a0a0a] text-white text-center">
          <div className="container mx-auto px-6">
            <h1 className="font-display text-4xl font-bold mb-4">Case study not found</h1>
            <Link to={l("/case-studies")} className="text-primary hover:underline font-semibold">
              ← {t.sections.viewAllCaseStudies}
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  const path = `/case-studies/${study.slug}`;

  return (
    <Layout>
      <SeoHead
        title={`${study.client} Case Study (${study.industry}) | Digital Coyotes`}
        description={study.summary}
        path={path}
        schemas={[
          buildOrganizationSchema(),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Case Studies", path: "/case-studies" },
            { name: study.client, path },
          ]),
        ]}
      />

      <section className="bg-[#f8f7f5] py-14 md:py-20 border-b border-border">
        <div className="container mx-auto px-6 max-w-5xl">
          <Link
            to={l("/case-studies")}
            className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-primary mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> {t.nav.caseStudies}
          </Link>

          <div className="flex flex-wrap items-center gap-4 mb-6">
            <div className="bg-white px-4 py-2 rounded-xl border border-border">
              <img
                src={study.logo}
                alt={study.client}
                className="h-10 w-auto object-contain mix-blend-multiply"
              />
            </div>
            <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white border border-border">
              {study.countryFlag} {study.industry} · {study.market}
            </span>
            <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white border border-border">
              Timeline: {study.timeline}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight">
            {study.client}: <span className="text-gradient-orange">{study.headlineMetric}</span> {study.headlineLabel}
          </h1>
          <p className="mt-5 text-base md:text-lg text-gray-700 leading-relaxed max-w-3xl">
            {study.summary}
          </p>

          <div className="mt-8 rounded-3xl overflow-hidden border border-border shadow-sm h-56 sm:h-72 lg:h-80 bg-muted">
            <img
              src={study.coverImage}
              alt={study.coverAlt}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid sm:grid-cols-3 gap-5 mt-10">
            {study.results.map((r) => (
              <div key={r.label} className="p-6 rounded-2xl bg-white border border-border">
                <p className="font-display text-3xl md:text-4xl font-extrabold text-primary">{r.value}</p>
                <p className="font-display font-semibold text-sm text-foreground mt-1">{r.label}</p>
                {r.note && <p className="text-xs text-muted-foreground mt-1.5">{r.note}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 max-w-5xl grid md:grid-cols-12 gap-10">
          <div className="md:col-span-7 space-y-10">
            <div>
              <p className="section-label mb-2">THE CHALLENGE</p>
              <h2 className="font-display text-2xl font-bold mb-3">What needed solving</h2>
              <p className="text-muted-foreground leading-relaxed">{study.challenge}</p>
            </div>

            <div>
              <p className="section-label mb-2">OUR APPROACH</p>
              <h2 className="font-display text-2xl font-bold mb-4">How we executed</h2>
              <ul className="space-y-3">
                {study.approach.map((step) => (
                  <li key={step} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-foreground/85 leading-relaxed">{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-7 rounded-2xl bg-[#f8f7f5] border border-border">
              <Quote className="w-6 h-6 text-primary mb-3" />
              <p className="text-foreground font-medium leading-relaxed mb-4">
                &ldquo;{study.quote.text}&rdquo;
              </p>
              <p className="text-sm font-semibold text-foreground">{study.quote.author}</p>
              <p className="text-xs text-muted-foreground">{study.quote.role}</p>
            </div>
          </div>

          <aside className="md:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl border border-border bg-[#f8f7f5]/60">
              <h3 className="font-display font-bold text-lg mb-4">Services Deployed</h3>
              <div className="space-y-2">
                {study.services.map((s) => (
                  <div key={s} className="px-4 py-2.5 rounded-xl bg-white border border-border text-sm font-medium">
                    {s}
                  </div>
                ))}
              </div>
              <Link
                to={l("/contact")}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary text-white font-semibold text-sm hover:opacity-90"
              >
                {t.nav.bookCall} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="p-6 rounded-2xl border border-border bg-white">
              <h3 className="font-display font-bold text-base mb-3">{t.nav.caseStudies}</h3>
              <div className="space-y-2.5">
                {CASE_STUDIES.filter((c) => c.slug !== study.slug).map((c) => (
                  <Link
                    key={c.slug}
                    to={l(`/case-studies/${c.slug}`)}
                    className="block p-3 rounded-xl border border-border hover:border-primary/50 transition-colors"
                  >
                    <p className="font-semibold text-sm text-foreground">{c.client}</p>
                    <p className="text-xs text-primary font-semibold mt-0.5">
                      {c.headlineMetric} · {c.industry}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </Layout>
  );
};

export default CaseStudyDetail;
