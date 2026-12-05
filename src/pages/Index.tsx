import Layout from "@/components/Layout";
import { SeoHead, buildOrganizationSchema, buildFaqSchema } from "@/lib/seo";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Star,
  CheckCircle2,
  ChevronDown,
  Clock,
  Calendar,
} from "lucide-react";
import { useEffect, useState } from "react";
import { SITE } from "@/data/site";
import { CASE_STUDIES } from "@/data/caseStudies";
import AgencyWalkthrough from "@/components/AgencyWalkthrough";
import AtomicServicesShowcase from "@/components/AtomicServicesShowcase";
import ApproachSection from "@/components/ApproachSection";
import CaseStudyCard from "@/components/CaseStudyCard";
import ClientsMarqueeSection from "@/components/ClientsMarqueeSection";
import { useLocale } from "@/lib/locale";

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

      {/* 1. Hero — Full-bleed dark architectural background video */}
      <section className="relative min-h-[86vh] flex flex-col justify-between bg-[#090808] text-white pt-8 pb-12 md:pt-12 md:pb-16 overflow-hidden border-b border-white/10">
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

        <div className="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-[#080707]/90 via-[#080707]/55 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080707]/85 to-transparent pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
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

      {/* 2. Proof Metrics Bar */}
      <section className="py-10 md:py-12 bg-white/85 backdrop-blur-[3px] border-b border-border/80">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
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
        </div>
      </section>

      {/* 3. Trusted by growing brands — Warm dark botanical dual marquee with large colored logos */}
      <ClientsMarqueeSection
        title="Clients"
        subtitle={t.proof.trustedBy}
      />

      {/* 4. Featured Case Studies — Atomic Digital Marketing 1 + 2 Premium Dark Card Showcase */}
      <section className="py-16 md:py-24 bg-[#FFF7F3]/85 backdrop-blur-[3px]">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-14 gap-6">
            <div>
              <p className="section-label mb-3">{t.sections.caseStudiesEyebrow}</p>
              <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-[64px] leading-[1.06] tracking-tight text-[#FC6D3A]">
                Featured Case Studies
              </h2>
              <p className="mt-3 text-sm sm:text-base text-muted-foreground max-w-xl">
                {t.sections.caseStudiesTitle} {t.sections.caseStudiesHighlight} across B2B logistics, dermatology, real estate, and healthcare.
              </p>
            </div>
            <Link
              to={l("/case-studies")}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#1F1E1E] hover:text-[#FC6D3A] transition-colors shrink-0"
            >
              {t.sections.viewAllCaseStudies} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* 1 Full-Width Showcase + 2-Column Row */}
          <div className="space-y-6">
            {CASE_STUDIES[0] && (
              <CaseStudyCard study={CASE_STUDIES[0]} featuredWide showHoverCta />
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CASE_STUDIES.slice(1, 3).map((cs) => (
                <CaseStudyCard key={cs.slug} study={cs} showHoverCta />
              ))}
            </div>
          </div>

          <div className="mt-10 md:mt-12 text-center">
            <Link
              to={l("/case-studies")}
              className="inline-flex items-center justify-center px-8 py-4 rounded-[3px] bg-[#1F1E1E] hover:bg-[#FC6D3A] text-white font-bold text-sm transition-colors"
            >
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Services Showcase — 6 Stacked Orange/Peach Slides */}
      <AtomicServicesShowcase />

      {/* 6. The Digital Coyotes Approach — Tilted 4-Card Interactive Deck (3rd ss) */}
      <ApproachSection />

      {/* 7. Channel Workflow — 5-Card Interactive Orange Strip (2nd ss) */}
      <AgencyWalkthrough />

      {/* 8. FAQ */}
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
