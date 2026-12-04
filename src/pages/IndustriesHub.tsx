import Layout from "@/components/Layout";
import { SeoHead, buildBreadcrumbSchema, buildOrganizationSchema } from "@/lib/seo";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { INDUSTRIES_LIST } from "@/data/industries";
import { IndustryIcon } from "@/components/IndustryIcon";
import { useLocale } from "@/lib/locale";

const IndustriesHub = () => {
  const { t, l } = useLocale();
  const columns: (1 | 2 | 3)[] = [1, 2, 3];

  return (
    <Layout>
      <SeoHead
        title="23 Industries We Serve | Digital Coyotes"
        description="Industry-specific SEO, AI search, paid ads, and conversion websites across Healthcare, Dental, Law Firms, Real Estate, SaaS, B2B, eCommerce, Hospitality, Retail, and White Label."
        path="/industries"
        schemas={[
          buildOrganizationSchema(),
          buildBreadcrumbSchema([
            { name: t.nav.home, path: l("/") },
            { name: t.nav.industries, path: l("/industries") },
          ]),
        ]}
      />

      <section className="bg-[#0a0a0a] text-white py-16 md:py-22">
        <div className="container mx-auto px-6 max-w-4xl">
          <nav aria-label="Breadcrumb" className="text-xs text-white/60 mb-4">
            <Link to={l("/")} className="hover:text-primary">{t.nav.home}</Link> /{" "}
            <span className="text-white">{t.nav.industries}</span>
          </nav>
          <p className="section-label mb-3">{t.sections.industriesEyebrow}</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight">
            Specialized digital playbooks across <span className="text-gradient-orange">23 industries</span>
          </h1>
          <p className="text-white/75 text-base md:text-lg mt-5 leading-relaxed">
            Every sector buys differently. Explore tailored SEO, paid media, and website conversion strategies built around your industry&apos;s exact buyer journey.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6">
            {columns.map((col) => (
              <div key={col} className="rounded-3xl bg-[#FFF8F4] border border-primary/15 p-5 space-y-2">
                {INDUSTRIES_LIST.filter((i) => i.column === col).map((ind) => (
                  <Link
                    key={ind.slug}
                    to={l(`/industries/${ind.slug}`)}
                    className="group flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl hover:bg-white transition-all border border-transparent hover:border-primary/20"
                  >
                    <div className="flex items-center gap-3.5">
                      <IndustryIcon icon={ind.icon} className="w-5 h-5 text-primary shrink-0" />
                      <span className="font-display font-semibold text-base text-foreground group-hover:text-primary transition-colors">
                        {ind.name}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default IndustriesHub;
