import Layout from "@/components/Layout";
import {
  SeoHead,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildOrganizationSchema,
  buildServiceSchema,
} from "@/lib/seo";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, ChevronDown, Clock, Layers } from "lucide-react";
import { useState } from "react";
import { CORE_SERVICES, getServiceBySlug } from "@/data/services";
import { useLocale } from "@/lib/locale";

const ServicePage = () => {
  const { slug } = useParams<{ slug: string }>();
  const { service, canonicalSlug } = getServiceBySlug(slug);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { t, l } = useLocale();

  if (!service || !canonicalSlug) {
    return (
      <Layout>
        <SeoHead
          title="Service Not Found | Digital Coyotes"
          description="The requested service page could not be found."
          path={`/services/${slug ?? ""}`}
          noindex
        />
        <section className="bg-[#0a0a0a] py-28 text-center text-white">
          <div className="container mx-auto px-6">
            <h1 className="font-display text-4xl font-bold">Service not found</h1>
            <Link
              to={l("/services/seo")}
              className="mt-6 inline-flex px-6 py-3 rounded-full bg-primary text-white font-semibold"
            >
              {t.nav.services}
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  const canonicalPath = `/services/${canonicalSlug}`;
  const localizedService = t.serviceNames[canonicalSlug];

  return (
    <Layout>
      <SeoHead
        title={service.metaTitle}
        description={service.metaDescription}
        path={canonicalPath}
        schemas={[
          buildOrganizationSchema(),
          buildBreadcrumbSchema([
            { name: t.nav.home, path: l("/") },
            { name: localizedService?.name ?? service.navName, path: l(canonicalPath) },
          ]),
          buildServiceSchema({
            name: service.title,
            description: service.metaDescription,
            path: l(canonicalPath),
          }),
          buildFaqSchema(service.faqs),
        ]}
      />

      <section className="bg-[#f8f7f5] text-[#0a0a0a] py-14 md:py-20 border-b border-border">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <nav aria-label="Breadcrumb" className="text-xs font-medium text-muted-foreground mb-4">
                <Link to={l("/")} className="hover:text-primary">
                  {t.nav.home}
                </Link>{" "}
                / <span className="text-foreground">{localizedService?.name ?? service.navName}</span>
              </nav>

              <p className="section-label mb-3">{localizedService?.name ?? service.title}</p>
              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight">
                {service.h1}
              </h1>

              <p className="mt-6 text-base md:text-lg text-gray-700 leading-relaxed bg-white p-5 rounded-2xl border border-border">
                {localizedService?.desc ?? service.answerFirst}
              </p>

              <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold">
                <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-border">
                  <Layers className="w-3.5 h-3.5 text-primary" /> {localizedService?.tag ?? "Tailored Scope"}
                </span>
                <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-border">
                  <Clock className="w-3.5 h-3.5 text-primary" /> {service.timelineGuide}
                </span>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to={l("/contact")}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary text-white font-semibold hover:opacity-90 transition-opacity"
                >
                  {t.nav.bookCall} <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to={l("/case-studies")}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-border bg-white font-semibold text-foreground hover:border-primary/50"
                >
                  {t.nav.caseStudies}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-border bg-white shadow-xl p-6 sm:p-7 space-y-4">
                <div className="rounded-2xl overflow-hidden border border-border aspect-[16/9] bg-muted">
                  <img
                    src={service.heroImage}
                    alt={service.heroAlt}
                    loading="eager"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
                    Scope Blueprint
                  </span>
                  <span className="text-xs font-medium text-muted-foreground">
                    {service.deliverables.length} Core Deliverables
                  </span>
                </div>
                <ul className="space-y-2.5">
                  {service.deliverables.slice(0, 4).map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-foreground/90">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-3 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                  <span>Direct Mumbai Senior Team</span>
                  <span className="font-semibold text-foreground">India · UAE · UK · US</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {(service.technologies || service.platforms) && (
        <section className="py-10 bg-white border-b border-border">
          <div className="container mx-auto px-6 text-center">
            <p className="section-label mb-4">STACK &amp; CHANNELS</p>
            <div className="flex flex-wrap justify-center gap-3">
              {service.technologies?.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 rounded-full border border-border bg-[#f8f7f5] text-sm font-semibold text-foreground"
                >
                  {tech}
                </span>
              ))}
              {service.platforms?.flatMap((p) =>
                p.items.map((item) => (
                  <span
                    key={item}
                    className="px-4 py-2 rounded-full border border-border bg-[#f8f7f5] text-sm font-semibold text-foreground"
                  >
                    {item}
                  </span>
                ))
              )}
            </div>
          </div>
        </section>
      )}

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <p className="section-label mb-3">DELIVERABLES</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-10">
            What is included in our <span className="text-gradient-orange">{service.navName}</span> scope
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {service.deliverables.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 p-6 rounded-2xl border border-border bg-[#f8f7f5]/60"
              >
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-foreground leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#0a0a0a] text-white">
        <div className="container mx-auto px-6">
          <p className="section-label mb-3">{t.sections.processEyebrow}</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-12">
            {t.sections.processTitle}{" "}
            <span className="text-gradient-orange">{t.sections.processHighlight}</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.process.map((p) => (
              <div key={p.step} className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <span className="font-display text-4xl font-extrabold text-primary">{p.step}</span>
                <h3 className="font-display text-xl font-bold mt-3 mb-2">{p.title}</h3>
                <p className="text-sm text-white/75 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <p className="section-label mb-3">OUTCOMES</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-10">
            Outcomes you can <span className="text-gradient-orange">measure</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-5">
            {service.benefits.map((b, i) => (
              <div
                key={b}
                className="flex items-center gap-4 p-6 rounded-2xl border border-border bg-[#f8f7f5]/50"
              >
                <span className="w-10 h-10 rounded-full bg-primary text-white font-display font-bold flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                <p className="font-medium text-foreground">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#f8f7f5] border-t border-border">
        <div className="container mx-auto px-6 max-w-4xl">
          <p className="section-label text-center mb-3">FAQ</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-10">
            {service.navName} <span className="text-gradient-orange">questions</span>
          </h2>
          <div className="space-y-3">
            {service.faqs.map((faq, idx) => {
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

      <section className="py-20 bg-white border-t border-border">
        <div className="container mx-auto px-6">
          <p className="section-label mb-3">{t.nav.services}</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            {CORE_SERVICES.filter((s) => s.slug !== canonicalSlug).map((s) => (
              <Link
                key={s.slug}
                to={l(`/services/${s.slug}`)}
                className="flex items-center justify-between p-5 rounded-2xl border border-border bg-[#f8f7f5]/60 hover:border-primary/50 hover:bg-white transition-all"
              >
                <span className="font-display font-semibold text-sm text-foreground">
                  {t.serviceNames[s.slug]?.name ?? s.navName}
                </span>
                <ArrowRight className="w-4 h-4 text-primary shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ServicePage;
