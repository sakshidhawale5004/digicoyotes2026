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
  TrendingUp,
  Clock,
} from "lucide-react";
import { useEffect, useState } from "react";
import { CLIENTS, INDUSTRIES, MARKETS, SITE } from "@/data/site";
import { CASE_STUDIES } from "@/data/caseStudies";
import { CORE_SERVICES } from "@/data/services";
import { INDUSTRIES_LIST } from "@/data/industries";
import { IndustryIcon } from "@/components/IndustryIcon";
import { useLocale } from "@/lib/locale";
import surajPhoto from "@/assets/suraj-bakale.jpg";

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

      {/* 1. Hero — Dark cinematic backdrop, floating case-study pill, glowing data grid & mobile-safe layout */}
      <section className="relative bg-[#070709] text-white pt-8 pb-16 md:pt-12 md:pb-24 overflow-hidden">
        {/* Ambient showreel backdrop + dark atmospheric scrim */}
        <video
          src="/video.mp4"
          poster={surajPhoto}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-25 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070709]/85 via-[#070709]/80 to-[#070709] pointer-events-none" />
        {/* Orange radial glow + perspective grid */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-[#ff5a1f]/15 blur-[130px] pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-72 bg-grid-perspective opacity-55 pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          {/* Top floating case-study launch pill (inspired by reference) */}
          <div className="flex justify-center mb-10 md:mb-14">
            <Link
              to={l("/case-studies/dermatiqua")}
              className="group inline-flex flex-wrap items-center justify-center gap-3 pl-5 pr-2 py-1.5 rounded-full bg-gradient-to-r from-[#ff5a1f] to-[#e04810] text-white text-xs sm:text-sm font-medium shadow-[0_10px_35px_-8px_rgba(255,90,31,0.65)] hover:brightness-110 transition-all"
            >
              <span>{t.hero.announcement}</span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/20 font-semibold">
                {t.hero.announcementCta}
                <span className="w-5 h-5 rounded-full bg-white text-[#ff5a1f] inline-flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-3 h-3" />
                </span>
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 mb-6 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-xs font-semibold tracking-[0.12em] uppercase text-white/90">
                  {t.hero.badge}
                </span>
              </div>

              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.06] tracking-tight text-white">
                {t.hero.h1Start}{" "}
                <span className="text-gradient-orange">{t.hero.h1Highlight}</span>{" "}
                {t.hero.h1End}
              </h1>

              <p className="mt-6 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
                {t.hero.subline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to={l("/contact")}
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-primary text-white font-semibold text-base hover:opacity-90 transition-opacity shadow-[0_12px_30px_-8px_rgba(255,90,31,0.65)]"
                >
                  {t.hero.primaryCta} <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to={l("/case-studies")}
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-white/25 bg-white/5 backdrop-blur-sm text-white font-semibold text-base hover:bg-white/10 transition-colors"
                >
                  {t.hero.secondaryCta}
                </Link>
              </div>

              {/* Timezone & trust bar */}
              <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/70">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-primary" />
                  Mumbai {times ? times.mumbai : "IST"} · Your time {times ? times.local : "Live"}
                </span>
                <span>•</span>
                <span>{SITE.stats.projectsCount} {t.proof.projectsLabel}</span>
                <span>•</span>
                <span>{SITE.stats.clientsCount} {t.proof.clientsLabel}</span>
              </div>
            </div>

            {/* Right: Glowing Analytics & Showreel Glass Card (stacks below on mobile — zero overlap) */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl border border-white/15 bg-white/[0.04] backdrop-blur-md p-6 shadow-2xl overflow-hidden">
                <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#ff5a1f]/25 blur-[70px] pointer-events-none" />

                <div className="flex items-center justify-between gap-3 mb-5 relative z-10">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                      {t.hero.showreelEyebrow}
                    </p>
                    <p className="text-sm font-semibold text-white mt-0.5">
                      Verified Campaign Telemetry
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-semibold">
                    <TrendingUp className="w-3.5 h-3.5" /> Active
                  </span>
                </div>

                {/* Stylized glowing SVG growth wave matching reference aesthetic */}
                <div className="relative rounded-2xl bg-black/50 border border-white/10 p-4 mb-5 overflow-hidden">
                  <svg viewBox="0 0 360 110" className="w-full h-24 overflow-visible" aria-hidden="true">
                    <defs>
                      <linearGradient id="dcHeroArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#ff5a1f" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="#ff5a1f" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0 90 C45 84, 70 68, 110 72 C155 76, 175 40, 220 44 C265 48, 295 16, 360 10 L360 110 L0 110 Z"
                      fill="url(#dcHeroArea)"
                    />
                    <path
                      d="M0 90 C45 84, 70 68, 110 72 C155 76, 175 40, 220 44 C265 48, 295 16, 360 10"
                      fill="none"
                      stroke="#ff5a1f"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <circle cx="110" cy="72" r="4" fill="#fff" />
                    <circle cx="220" cy="44" r="4" fill="#fff" />
                    <circle cx="356" cy="11" r="5" fill="#ff5a1f" stroke="#fff" strokeWidth="2" />
                  </svg>
                  <div className="flex items-center justify-between text-[11px] text-white/60 mt-1" dir="ltr">
                    <span>SEO &amp; AEO</span>
                    <span>Meta &amp; Google Ads</span>
                    <span className="text-primary font-semibold">Pipeline Growth</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 relative z-10">
                  <Link
                    to={l("/case-studies/dermatiqua")}
                    className="p-4 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-primary/50 transition-colors"
                  >
                    <p className="font-display text-2xl font-extrabold text-primary" dir="ltr">₹39.58</p>
                    <p className="text-xs text-white/80 mt-0.5">Meta Conversation Cost</p>
                    <p className="text-[11px] text-white/50 mt-1">Dermatiqua · 290 chats</p>
                  </Link>
                  <Link
                    to={l("/case-studies/athena-global-logistics")}
                    className="p-4 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-primary/50 transition-colors"
                  >
                    <p className="font-display text-2xl font-extrabold text-white" dir="ltr">1.8s</p>
                    <p className="text-xs text-white/80 mt-0.5">Mobile Page Speed</p>
                    <p className="text-[11px] text-white/50 mt-1">Athena Logistics · B2B</p>
                  </Link>
                </div>

                <p className="text-xs text-white/60 mt-4 pt-4 border-t border-white/10">
                  {t.hero.showreelCaption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Proof Bar */}
      <section className="py-12 md:py-16 bg-white border-b border-border">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="p-6 rounded-2xl bg-[#f8f7f5] border border-border">
              <p className="font-display text-3xl md:text-4xl font-bold text-foreground" dir="ltr">
                {SITE.stats.projectsCount}
              </p>
              <p className="text-sm text-muted-foreground mt-1 font-medium">{t.proof.projectsLabel}</p>
            </div>
            <div className="p-6 rounded-2xl bg-[#f8f7f5] border border-border">
              <p className="font-display text-3xl md:text-4xl font-bold text-foreground" dir="ltr">
                {SITE.stats.clientsCount}
              </p>
              <p className="text-sm text-muted-foreground mt-1 font-medium">{t.proof.clientsLabel}</p>
            </div>
            <div className="p-6 rounded-2xl bg-[#f8f7f5] border border-border">
              <p className="font-display text-3xl md:text-4xl font-bold text-foreground" dir="ltr">
                {SITE.stats.experienceYears}
              </p>
              <p className="text-sm text-muted-foreground mt-1 font-medium">{t.proof.expertiseLabel}</p>
            </div>
            <div className="p-6 rounded-2xl bg-[#f8f7f5] border border-border">
              <div className="flex items-center gap-1.5">
                <p className="font-display text-3xl md:text-4xl font-bold text-foreground" dir="ltr">
                  {SITE.stats.googleRating}
                </p>
                <Star className="w-5 h-5 fill-primary text-primary" />
              </div>
              <p className="text-sm text-muted-foreground mt-1 font-medium">{t.proof.ratingLabel}</p>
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
                className="h-20 rounded-xl border border-border bg-white px-4 flex items-center justify-center hover:border-primary/40 transition-colors"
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

      {/* 3. Featured Case Studies */}
      <section className="py-20 bg-[#f8f7f5]">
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
                className="group rounded-3xl bg-white border border-border p-7 flex flex-col justify-between hover:border-primary/50 hover:shadow-xl transition-all"
              >
                <div>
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

                  <p className="font-display text-4xl font-extrabold text-primary mb-1" dir="ltr">
                    {cs.headlineMetric}
                  </p>
                  <p className="text-sm font-semibold text-foreground mb-4">{cs.headlineLabel}</p>
                  <h3 className="font-display text-xl font-bold text-foreground group-hover:text-primary transition-colors mb-2">
                    {cs.client}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{cs.summary}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-border flex items-center justify-between text-sm font-semibold text-foreground group-hover:text-primary">
                  <span>{t.sections.readCaseStudy}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mb-12">
            <p className="section-label mb-3">{t.sections.servicesEyebrow}</p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
              {t.sections.servicesTitle}{" "}
              <span className="text-gradient-orange">{t.sections.servicesHighlight}</span>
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
                  className="group p-6 rounded-2xl border border-border bg-[#f8f7f5]/60 hover:bg-white hover:border-primary/50 hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary transition-colors">
                      <Icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {localized?.name ?? s.navName}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {localized?.desc ?? s.shortDesc}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-border/80 flex items-center justify-between text-xs font-semibold text-foreground/80 group-hover:text-primary">
                    <span>{localized?.price ?? s.pricingGuide}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Industries */}
      <section className="py-20 bg-[#f8f7f5] border-y border-border">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="max-w-2xl">
              <p className="section-label mb-3">{t.sections.industriesEyebrow}</p>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
                {t.sections.industriesTitle}{" "}
                <span className="text-gradient-orange">{t.sections.industriesHighlight}</span>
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
                className="p-7 rounded-2xl bg-white border border-border hover:border-primary/40 transition-colors"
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
                className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#FFF8F4] border border-primary/15 hover:border-primary text-xs font-semibold text-foreground hover:text-primary transition-colors"
              >
                <IndustryIcon icon={item.icon} className="w-4 h-4 text-primary shrink-0" />
                <span className="truncate">{item.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Markets We Serve */}
      <section className="py-20 bg-white">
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
                className="p-6 rounded-2xl border border-border bg-[#f8f7f5]/60 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center gap-1.5 font-display font-bold text-lg text-foreground">
                      <Globe className="w-4 h-4 text-primary" /> {m.region}
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white border border-border text-foreground">
                      {m.currency}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{m.note}</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {m.cities.map((c) => (
                    <span
                      key={c}
                      className="text-xs px-2.5 py-1 rounded-full bg-white border border-border text-foreground/80"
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

      {/* 7. Process */}
      <section className="py-20 bg-[#0a0a0a] text-white">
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
              <div key={p.step} className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <span className="font-display text-4xl font-extrabold text-primary">{p.step}</span>
                <h3 className="font-display text-xl font-bold mt-4 mb-2 text-white">{p.title}</h3>
                <p className="text-sm text-white/75 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Client Perspectives */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <p className="section-label mb-3">{t.sections.testimonialsEyebrow}</p>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
                {t.sections.testimonialsTitle}{" "}
                <span className="text-gradient-orange">{t.sections.testimonialsHighlight}</span>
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
                className="p-7 rounded-2xl border border-border bg-[#f8f7f5]/50 flex flex-col justify-between"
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

      {/* 9. FAQ */}
      <section className="py-20 bg-[#f8f7f5] border-t border-border">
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
                <div key={item.q} className="rounded-2xl bg-white border border-border overflow-hidden">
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

          <div className="mt-10 p-6 rounded-2xl bg-white border border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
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
