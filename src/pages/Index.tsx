import Layout from "@/components/Layout";
import { SeoHead, buildOrganizationSchema, buildFaqSchema } from "@/lib/seo";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  Sparkles,
  Megaphone,
  Target,
  Code,
  ShoppingBag,
  Palette,
  Video,
  Star,
  Globe,
  CheckCircle2,
  ChevronDown,
  LayoutGrid,
  Mail,
  Clock,
  Calendar,
} from "lucide-react";
import { useEffect, useState } from "react";
import { CLIENTS, INDUSTRIES, MARKETS, SITE } from "@/data/site";
import { CASE_STUDIES } from "@/data/caseStudies";
import { CORE_SERVICES } from "@/data/services";
import { INDUSTRIES_LIST } from "@/data/industries";
import { IndustryIcon } from "@/components/IndustryIcon";
import AgencyWalkthrough from "@/components/AgencyWalkthrough";
import GrowthAnatomyStudio from "@/components/GrowthAnatomyStudio";
import { useLocale } from "@/lib/locale";

const serviceIcons: Record<string, typeof Search> = {
  seo: Search,
  "aeo-geo": Sparkles,
  "meta-ads": Megaphone,
  "google-ads": Target,
  "website-design": Code,
  ecommerce: ShoppingBag,
  branding: Palette,
  "social-media": Video,
  "digital-360": LayoutGrid,
  "email-marketing": Mail,
};

const Index = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [times, setTimes] = useState<{ mumbai: string; local: string } | null>(null);
  const { t, l } = useLocale();

  useEffect(() => {
    const updateTimes = () => {
      const now = new Date();
      const mumbai = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kolkata",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }).format(now);
      const local = new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }).format(now);
      setTimes({ mumbai, local });
    };
    updateTimes();
    const id = setInterval(updateTimes, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <Layout>
      <SeoHead
        title={t.hero.seoTitle}
        description={t.hero.seoDescription}
        path="/"
        schemas={[buildOrganizationSchema(), buildFaqSchema(t.faqs)]}
      />

      {/* 1. Hero — Full-bleed dark architectural background video with editorial typography */}
      <section className="relative min-h-[86vh] flex flex-col justify-between bg-[#090808] text-white pt-8 pb-12 md:pt-12 md:pb-16 overflow-hidden border-b border-white/10">
        {/* Full-bleed Hero Background Video */}
        <video
          src="/5657af743257c466354ddac1b85c3386.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none rtl:-scale-x-100"
        />

        {/* Luxury directional gradient scrim so typography stays razor-sharp while orange beams shine */}
        <div className="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-[#080707]/90 via-[#080707]/55 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080707]/85 to-transparent pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          {/* Top frosted-glass announcement pill */}
          <div className="flex justify-center mb-10 md:mb-14">
            <Link
              to={l("/case-studies/dermatiqua")}
              className="group inline-flex flex-wrap items-center justify-center gap-3 pl-4 pr-2 py-1.5 rounded-full bg-white/[0.08] backdrop-blur-md border border-white/15 hover:border-primary/60 text-white text-xs sm:text-sm font-medium shadow-[0_12px_32px_-10px_rgba(0,0,0,0.65)] transition-all"
            >
              <span className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span>{t.hero.announcement}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary text-white font-semibold text-xs">
                {t.hero.announcementCta}
                <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          </div>
        </div>

        <div className="container mx-auto px-6 relative z-10 my-auto py-6 md:py-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-5">
              <span className="w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_12px_rgba(255,90,31,0.9)]" />
              <span className="mono-label text-white/75 tracking-[0.2em]">
                {t.hero.badge}
              </span>
            </div>

            <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] leading-[1.06] tracking-tight text-white">
              {t.hero.h1Start}{" "}
              <span className="block mt-1 text-gradient-orange">{t.hero.h1Highlight}</span>
              {t.hero.h1End ? (
                <span className="block mt-1 text-white">{t.hero.h1End}</span>
              ) : null}
            </h1>

            <p className="mt-6 text-base sm:text-xl text-white/75 max-w-xl leading-relaxed font-normal">
              {t.hero.subline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to={l("/contact#schedule-call")}
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-gradient-orange text-white font-semibold text-base hover:brightness-110 transition-all shadow-[0_14px_34px_-8px_rgba(255,90,31,0.65)]"
              >
                <Calendar className="w-4 h-4" />
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to={l("/case-studies")}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/25 bg-white/[0.07] backdrop-blur-md text-white font-semibold text-base hover:border-primary/70 hover:bg-white/15 transition-all"
              >
                {t.hero.secondaryCta}
              </Link>
            </div>
          </div>
        </div>

        {/* Clean bottom trust & live timezone bar */}
        <div className="container mx-auto px-6 relative z-10">
          <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-white/75">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="inline-flex items-center gap-2 font-medium text-white">
                <Clock className="w-4 h-4 text-primary" />
                Mumbai {times ? times.mumbai : "IST"} · Your time {times ? times.local : "Live"}
              </span>
              <span className="hidden sm:inline text-white/30">|</span>
              <span>
                {SITE.stats.projectsCount} {t.proof.projectsLabel}
              </span>
              <span className="hidden sm:inline text-white/30">|</span>
              <span>
                {SITE.stats.clientsCount} {t.proof.clientsLabel}
              </span>
            </div>
            <Link
              to={l("/case-studies")}
              className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
            >
              {t.sections.viewAllCaseStudies} <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Proof Bar */}
      <section className="py-12 md:py-16 bg-white/70 backdrop-blur-[3px] border-b border-border/80">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="p-6 rounded-2xl bg-[#f8f7f5]/90 border border-border">
              <p className="font-display text-3xl md:text-4xl font-bold text-foreground" dir="ltr">
                {SITE.stats.projectsCount}
              </p>
              <p className="text-sm text-muted-foreground mt-1 font-medium">
                {t.proof.projectsLabel}
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[#f8f7f5]/90 border border-border">
              <p className="font-display text-3xl md:text-4xl font-bold text-foreground" dir="ltr">
                {SITE.stats.clientsCount}
              </p>
              <p className="text-sm text-muted-foreground mt-1 font-medium">
                {t.proof.clientsLabel}
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[#f8f7f5]/90 border border-border">
              <p className="font-display text-3xl md:text-4xl font-bold text-foreground" dir="ltr">
                {SITE.stats.experienceYears}
              </p>
              <p className="text-sm text-muted-foreground mt-1 font-medium">
                {t.proof.expertiseLabel}
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[#f8f7f5]/90 border border-border">
              <div className="flex items-center gap-1.5">
                <p className="font-display text-3xl md:text-4xl font-bold text-foreground" dir="ltr">
                  {SITE.stats.googleRating}
                </p>
                <Star className="w-5 h-5 fill-primary text-primary" />
              </div>
              <p className="text-sm text-muted-foreground mt-1 font-medium">
                {t.proof.ratingLabel}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {t.proof.trustedBy}
            </p>
            <Link to={l("/clients")} className="text-xs font-semibold text-primary hover:underline">
              {t.proof.viewAllClients}
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {CLIENTS.slice(0, 12).map((client) => (
              <div
                key={client.name}
                className="h-20 rounded-xl border border-border bg-white/95 px-4 flex items-center justify-center hover:border-primary/40 transition-colors"
                title={`${client.name} — ${client.category}`}
              >
                <img
                  src={client.image}
                  alt={client.name}
                  loading="lazy"
                  className="max-h-11 max-w-[120px] w-auto object-contain grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all mix-blend-multiply"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Unique Signature Section: Interactive Before/After Anatomy Studio */}
      <GrowthAnatomyStudio />

      {/* 4. Featured Case Studies */}
      <section className="py-20 bg-white/65 backdrop-blur-[3px]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <p className="section-label mb-3">{t.sections.caseStudiesEyebrow}</p>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
                {t.sections.caseStudiesTitle}{" "}
                <span className="text-gradient-orange">{t.sections.caseStudiesHighlight}</span>
              </h2>
            </div>
            <Link
              to={l("/case-studies")}
              className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary transition-colors"
            >
              {t.sections.viewAllCaseStudies} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {CASE_STUDIES.slice(0, 3).map((cs) => (
              <Link
                key={cs.slug}
                to={l(`/case-studies/${cs.slug}`)}
                className="group rounded-3xl bg-white/95 border border-border overflow-hidden flex flex-col justify-between hover:border-primary/50 hover:shadow-xl transition-all"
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
                  <div className="p-7 pb-0">
                    <div className="flex items-center justify-between gap-3 mb-6">
                    <div className="h-12 w-28 flex items-center">
                      <img
                        src={cs.logo}
                        alt={cs.client}
                        className="max-h-10 max-w-full object-contain mix-blend-multiply"
                        loading="lazy"
                      />
                    </div>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#f8f7f5] border border-border text-foreground/80">
                      {cs.countryFlag} {cs.industry}
                    </span>
                  </div>

                  <p className="font-display text-4xl font-bold text-primary mb-1" dir="ltr">
                    {cs.headlineMetric}
                  </p>
                  <p className="text-sm font-semibold text-foreground mb-4">{cs.headlineLabel}</p>
                  <h3 className="font-display text-xl font-bold text-foreground group-hover:text-primary transition-colors mb-2">
                    {cs.client}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{cs.summary}</p>
                  </div>
                </div>

                <div className="px-7 pb-7">
                  <div className="mt-6 pt-4 border-t border-border flex items-center justify-between text-sm font-semibold text-foreground group-hover:text-primary">
                    <span>{t.sections.readCaseStudy}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Services (No Pricing) */}
      <section className="py-20 bg-[#f8f7f5]/75 backdrop-blur-[3px] border-t border-border/80">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-border/80 mb-8">
            <span className="mono-label text-primary">{t.sections.servicesEyebrow}</span>
            <span className="mono-label text-muted-foreground">10 CORE SERVICES</span>
          </div>
          <div className="max-w-2xl mb-12">
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
              {t.sections.servicesTitle} {t.sections.servicesHighlight}
            </h2>
            <p className="text-muted-foreground mt-4 text-base md:text-lg">{t.sections.servicesSub}</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_SERVICES.map((s) => {
              const Icon = serviceIcons[s.slug] ?? Code;
              const localized = t.serviceNames[s.slug];
              return (
                <Link
                  key={s.slug}
                  to={l(`/services/${s.slug}`)}
                  className="group rounded-2xl border border-border bg-white/90 hover:bg-white hover:border-primary/50 hover:shadow-lg transition-all overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-muted">
                      <img
                        src={s.heroImage}
                        alt={s.heroAlt}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 w-9 h-9 rounded-xl bg-white/95 backdrop-blur-sm border border-border/80 flex items-center justify-center shadow-sm group-hover:bg-primary group-hover:border-primary transition-colors">
                        <Icon className="w-4 h-4 text-primary group-hover:text-white transition-colors" />
                      </div>
                    </div>
                    <div className="p-5 pb-0">
                      <h3 className="font-display text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {localized?.name ?? s.navName}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {localized?.desc ?? s.shortDesc}
                      </p>
                    </div>
                  </div>
                  <div className="p-5 pt-0">
                    <div className="mt-5 pt-3 border-t border-border/80 flex items-center justify-between text-xs font-semibold text-foreground/80 group-hover:text-primary">
                      <span>{localized?.tag ?? "Explore scope"}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Channel Execution Playbooks */}
      <AgencyWalkthrough />

      {/* 7. Industries */}
      <section className="py-20 bg-[#f8f7f5]/75 backdrop-blur-[3px] border-y border-border/80">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="max-w-2xl">
              <p className="section-label mb-3">{t.sections.industriesEyebrow}</p>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
                {t.sections.industriesTitle} {t.sections.industriesHighlight}
              </h2>
            </div>
            <Link
              to={l("/industries")}
              className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1"
            >
              View all 23 industries <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {INDUSTRIES.map((ind) => (
              <div
                key={ind.name}
                className="p-7 rounded-2xl bg-white/95 border border-border hover:border-primary/40 transition-colors"
              >
                <h3 className="font-display text-xl font-bold text-foreground mb-2">{ind.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{ind.desc}</p>
                <p className="text-xs font-semibold text-primary">
                  {t.sections.industriesClientsPrefix} {ind.examples}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {INDUSTRIES_LIST.slice(0, 12).map((item) => (
              <Link
                key={item.slug}
                to={l(`/industries/${item.slug}`)}
                className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-white/90 border border-primary/15 hover:border-primary text-xs font-semibold text-foreground hover:text-primary transition-colors"
              >
                <IndustryIcon icon={item.icon} className="w-4 h-4 text-primary shrink-0" />
                <span className="truncate">{item.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Markets We Serve */}
      <section className="py-20 bg-white/70 backdrop-blur-[3px]">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mb-12">
            <p className="section-label mb-3">{t.sections.marketsEyebrow}</p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
              {t.sections.marketsTitle}{" "}
              <span className="text-gradient-orange">{t.sections.marketsHighlight}</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MARKETS.map((m) => (
              <div
                key={m.region}
                className="p-6 rounded-2xl border border-border bg-white/90 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3 gap-2">
                    <span className="inline-flex items-center gap-1.5 font-display font-bold text-lg text-foreground">
                      <Globe className="w-4 h-4 text-primary shrink-0" /> {m.region}
                    </span>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#f8f7f5] border border-border text-foreground shrink-0">
                      {m.coverage}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{m.note}</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {m.cities.map((c) => (
                    <span
                      key={c}
                      className="text-xs px-2.5 py-1 rounded-full bg-[#f8f7f5] border border-border text-foreground/80"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Process */}
      <section className="py-20 bg-[#0a0a0a]/85 backdrop-blur-sm text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mb-14">
            <p className="section-label mb-3">{t.sections.processEyebrow}</p>
            <h2 className="font-display text-3xl md:text-5xl font-bold">
              {t.sections.processTitle}{" "}
              <span className="text-gradient-orange">{t.sections.processHighlight}</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.processSteps.map((p) => (
              <div key={p.step} className="p-6 rounded-2xl bg-white/[0.06] border border-white/10">
                <span className="font-display text-4xl font-bold text-primary">{p.step}</span>
                <h3 className="font-display text-xl font-bold mt-4 mb-2 text-white">{p.title}</h3>
                <p className="text-sm text-white/75 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Client Perspectives */}
      <section className="py-20 bg-white/90 backdrop-blur-[4px]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <p className="section-label mb-3">{t.sections.testimonialsEyebrow}</p>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
                {t.sections.testimonialsTitle} {t.sections.testimonialsHighlight}
              </h2>
            </div>
            <Link to={l("/case-studies")} className="text-sm font-semibold text-primary hover:underline">
              {t.sections.exploreCaseStudies}
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {CASE_STUDIES.slice(0, 3).map((cs) => (
              <div
                key={cs.slug}
                className="p-7 rounded-2xl border border-border bg-white/90 flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-foreground/85 text-sm leading-relaxed mb-6">
                    &ldquo;{cs.quote.text}&rdquo;
                  </p>
                </div>
                <div className="flex items-center justify-between gap-3 pt-4 border-t border-border">
                  <div className="flex items-center gap-3">
                    <img
                      src={cs.logo}
                      alt={cs.client}
                      className="w-10 h-10 rounded-lg object-contain bg-white p-1 border border-border"
                      loading="lazy"
                    />
                    <div>
                      <p className="font-display font-semibold text-sm text-foreground">
                        {cs.quote.author}
                      </p>
                      <p className="text-xs text-muted-foreground">{cs.quote.role}</p>
                    </div>
                  </div>
                  <Link
                    to={l(`/case-studies/${cs.slug}`)}
                    className="text-xs font-semibold text-primary hover:underline shrink-0"
                  >
                    {t.sections.caseStudyLink}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FAQ */}
      <section className="py-20 bg-[#f8f7f5]/90 backdrop-blur-[4px] border-t border-border/80">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-12">
            <p className="section-label mb-3">{t.sections.faqEyebrow}</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              {t.sections.faqTitle}{" "}
              <span className="text-gradient-orange">{t.sections.faqHighlight}</span>
            </h2>
          </div>

          <div className="space-y-3">
            {t.faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="rounded-2xl bg-white/95 border border-border overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 text-start flex items-center justify-between gap-4 font-display font-semibold text-base text-foreground hover:text-primary transition-colors"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform ${
                        isOpen ? "rotate-180 text-primary" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed border-t border-border/60 pt-4">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-10 p-6 rounded-2xl bg-white/95 border border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="font-display font-semibold text-sm text-foreground">
                  {t.sections.auditTitle}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">{t.sections.auditSub}</p>
              </div>
            </div>
            <Link
              to={l("/contact")}
              className="px-5 py-2.5 rounded-full bg-primary text-white text-xs font-semibold shrink-0 hover:opacity-90"
            >
              {t.sections.auditCta}
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
