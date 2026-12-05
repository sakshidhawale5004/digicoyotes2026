import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Layers,
  Sparkles,
} from "lucide-react";
import { useLocale } from "@/lib/locale";

interface AnatomyChange {
  id: string;
  label: string;
  legacyIssue: string;
  shippedFix: string;
  impact: string;
}

interface BlueprintCase {
  id: string;
  tab: string;
  client: string;
  market: string;
  caseStudySlug: string;
  serviceSlug: string;
  headlineResult: string;
  resultSub: string;
  beforeTitle: string;
  beforeMetrics: { label: string; value: string }[];
  afterTitle: string;
  afterMetrics: { label: string; value: string }[];
  changes: AnatomyChange[];
}

const BLUEPRINTS: BlueprintCase[] = [
  {
    id: "athena-b2b",
    tab: "B2B Web & Search",
    client: "Athena Global Logistics",
    market: "India & UAE",
    caseStudySlug: "athena-global-logistics",
    serviceSlug: "seo",
    headlineResult: "+145%",
    resultSub: "Qualified B2B freight inquiries in 90 days",
    beforeTitle: "Legacy Brochure Website",
    beforeMetrics: [
      { label: "Mobile Load", value: "5.2s" },
      { label: "Top-10 Keywords", value: "2" },
    ],
    afterTitle: "Corridor Search Architecture",
    afterMetrics: [
      { label: "Mobile Load", value: "1.8s" },
      { label: "Top-10 Keywords", value: "18+" },
    ],
    changes: [
      {
        id: "01",
        label: "Corridor Landing Pages",
        legacyIssue: "Air cargo, sea freight, and customs all lived on one generic page.",
        shippedFix: "Dedicated Air, Sea, Warehousing & UAE–India corridor pages.",
        impact: "Ranked 18+ commercial freight terms in Top 10",
      },
      {
        id: "02",
        label: "Mobile Speed & Hierarchy",
        legacyIssue: "Oversized legacy assets delayed mobile paint to 5.2 seconds.",
        shippedFix: "Streamlined responsive architecture loading cleanly in 1.8s.",
        impact: "Lower mobile drop-off from B2B Search clicks",
      },
      {
        id: "03",
        label: "Trade-Lane RFP Capture",
        legacyIssue: "Buyers had to dig through the footer just to email for rates.",
        shippedFix: "Embedded trade-lane quote forms & schema directly on each corridor.",
        impact: "+145% increase in qualified B2B quote requests",
      },
    ],
  },
  {
    id: "dermatiqua-meta",
    tab: "Meta Reels & WhatsApp",
    client: "Dermatiqua",
    market: "India D2C & Consults",
    caseStudySlug: "dermatiqua",
    serviceSlug: "meta-ads",
    headlineResult: "290+",
    resultSub: "Direct WhatsApp consultation chats in 60 days",
    beforeTitle: "Unsegmented Cold Traffic",
    beforeMetrics: [
      { label: "Ad Frequency", value: "4.1x+" },
      { label: "Attribution", value: "Pixel Only" },
    ],
    afterTitle: "Reels-to-WhatsApp Funnel",
    afterMetrics: [
      { label: "Conversations", value: "290" },
      { label: "Qualified Leads", value: "88" },
    ],
    changes: [
      {
        id: "01",
        label: "Creative Hook Rotation",
        legacyIssue: "Single static creatives fatigued narrow skincare audiences fast.",
        shippedFix: "3-angle ingredient-education Reels rotated in bi-weekly sprints.",
        impact: "185,002 impressions with 56,270 unique reach",
      },
      {
        id: "02",
        label: "WhatsApp Conversation Routing",
        legacyIssue: "Long web forms created friction for mobile Instagram shoppers.",
        shippedFix: "Click-to-WhatsApp routing matched instant consultation intent.",
        impact: "290 direct chats while keeping frequency at 3.29",
      },
      {
        id: "03",
        label: "Conversions API Hygiene",
        legacyIssue: "Browser-only cookies lost conversion signals across mobile.",
        shippedFix: "Meta Pixel paired with server-side CAPI & audience exclusions.",
        impact: "88 qualified leads tracked cleanly end-to-end",
      },
    ],
  },
  {
    id: "shree-healthcare",
    tab: "Clinic Local SEO & UX",
    client: "Shree Hospital",
    market: "Maharashtra, India",
    caseStudySlug: "shree-hospital",
    serviceSlug: "website-design",
    headlineResult: "2.4x",
    resultSub: "Monthly patient appointment calls",
    beforeTitle: "Static Hospital Directory",
    beforeMetrics: [
      { label: "Map Pack", value: "Page 2" },
      { label: "Booking UX", value: "Multi-step" },
    ],
    afterTitle: "Patient-First Discovery UX",
    afterMetrics: [
      { label: "Map Pack", value: "Top 3" },
      { label: "Search Reach", value: "+210%" },
    ],
    changes: [
      {
        id: "01",
        label: "Department Pages & Schema",
        legacyIssue: "Patients searching treatments landed on a generic homepage.",
        shippedFix: "Individual specialty pages with credentials & Medical schema.",
        impact: "Top 3 Google Map Pack rankings across departments",
      },
      {
        id: "02",
        label: "Scannable OPD Timings",
        legacyIssue: "Doctor schedules were trapped inside scanned PDF downloads.",
        shippedFix: "Clean HTML physician schedule cards built for mobile viewports.",
        impact: "+210% growth in organic patient search impressions",
      },
      {
        id: "03",
        label: "One-Tap Appointment Flow",
        legacyIssue: "Desktop-style forms delayed urgent clinic appointment inquiries.",
        shippedFix: "Prominent mobile click-to-call & WhatsApp booking triggers.",
        impact: "2.4x increase in monthly appointment calls",
      },
    ],
  },
];

const GrowthAnatomyStudio = () => {
  const [activeId, setActiveId] = useState<string>(BLUEPRINTS[0].id);
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const { locale, l } = useLocale();
  const isArabic = locale === "ar-ae";

  const blueprint = BLUEPRINTS.find((b) => b.id === activeId) ?? BLUEPRINTS[0];
  const activeStep = blueprint.changes[activeStepIdx] ?? blueprint.changes[0];

  const handleSelectBlueprint = (id: string) => {
    setActiveId(id);
    setActiveStepIdx(0);
  };

  return (
    <section
      aria-labelledby="anatomy-studio-heading"
      className="py-20 md:py-24 bg-[#f8f7f5]/75 backdrop-blur-[2px] border-y border-border/80"
    >
      <div className="container mx-auto px-6">
        {/* Header & Client Blueprint Selector */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-3">
              <Layers className="w-3.5 h-3.5" />
              <span>
                {isArabic ? "دراسة التحول قبل وبعد" : "TRANSFORMATION ANATOMY"}
              </span>
            </div>
            <h2
              id="anatomy-studio-heading"
              className="font-display text-3xl md:text-5xl font-bold text-foreground leading-[1.1]"
            >
              {isArabic
                ? "كيف نحول الاختناقات إلى بنية نمو متكاملة"
                : "What actually changes inside a Digital Coyotes build"}
            </h2>
            <p className="text-muted-foreground mt-4 text-base md:text-lg leading-relaxed">
              {isArabic
                ? "اختر نموذج عميل واضغط على كل خطوة لمقارنة الحالة السابقة بالبنية الهندسية والتسويقية المنفذة."
                : "Select a client model and inspect each step side-by-side—comparing the legacy bottleneck on the left with the shipped architecture on the right."}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {BLUEPRINTS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectBlueprint(item.id)}
                className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-all ${
                  blueprint.id === item.id
                    ? "bg-[#0a0a0a] text-white border-[#0a0a0a] shadow-md"
                    : "bg-white text-foreground/80 border-border hover:border-primary/60 hover:text-primary"
                }`}
              >
                {item.tab}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Non-Overlapping Comparison Architecture */}
        <div className="rounded-3xl bg-white border border-black/[0.08] shadow-[0_24px_60px_-28px_rgba(0,0,0,0.12)] p-5 sm:p-8">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-7 border-b border-border">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="font-display font-bold text-xl sm:text-2xl text-foreground">
                {blueprint.client}
              </h3>
              <span className="px-3 py-1 rounded-full bg-[#f8f7f5] border border-border text-xs font-medium text-muted-foreground">
                {blueprint.market}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-end">
                <p className="font-display font-bold text-2xl sm:text-3xl text-primary leading-none" dir="ltr">
                  {blueprint.headlineResult}
                </p>
                <p className="text-[11px] font-medium text-muted-foreground mt-1">
                  {blueprint.resultSub}
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Step Pill Bar */}
          <div className="flex flex-wrap items-center gap-2 mb-7">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground me-2">
              Inspect Layer:
            </span>
            {blueprint.changes.map((step, idx) => (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveStepIdx(idx)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
                  activeStepIdx === idx
                    ? "bg-primary text-white border-primary shadow-[0_6px_18px_-4px_rgba(255,90,31,0.5)]"
                    : "bg-[#f8f7f5] text-foreground/80 border-border hover:border-primary/40"
                }`}
              >
                <span>{step.id}</span>
                <span>{step.label}</span>
              </button>
            ))}
          </div>

          {/* Side-by-Side Comparison Panels (Zero Clipping / Zero Overlapping) */}
          <div className="grid lg:grid-cols-2 gap-6 items-stretch">
            {/* BEFORE PANEL */}
            <div className="rounded-2xl bg-[#141313] text-white p-6 border border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-white/10">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-rose-300">
                    <AlertCircle className="w-3.5 h-3.5" /> Before · Legacy Bottleneck
                  </span>
                  <span className="text-xs text-white/60 font-medium">{blueprint.beforeTitle}</span>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-5">
                  {blueprint.beforeMetrics.map((m) => (
                    <div
                      key={m.label}
                      className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10"
                    >
                      <p className="font-display text-2xl font-bold text-rose-300" dir="ltr">
                        {m.value}
                      </p>
                      <p className="text-xs text-white/60 mt-0.5">{m.label}</p>
                    </div>
                  ))}
                </div>

                <div className="space-y-2.5">
                  {blueprint.changes.map((step, idx) => {
                    const isFocused = activeStepIdx === idx;
                    return (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => setActiveStepIdx(idx)}
                        className={`w-full text-start p-4 rounded-xl border transition-all ${
                          isFocused
                            ? "bg-white/[0.09] border-rose-400/50 shadow-sm"
                            : "bg-white/[0.02] border-white/[0.08] opacity-65 hover:opacity-90"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-xs font-semibold text-white">
                            {step.id} · {step.label}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                          {step.legacyIssue}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* AFTER PANEL */}
            <div className="rounded-2xl bg-gradient-to-br from-[#FFF9F5] via-white to-[#FFF4EC] text-foreground p-6 border border-primary/25 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-primary/15">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
                    <Sparkles className="w-3.5 h-3.5" /> After · Engineered Build
                  </span>
                  <span className="text-xs text-muted-foreground font-medium">
                    {blueprint.afterTitle}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-5">
                  {blueprint.afterMetrics.map((m) => (
                    <div
                      key={m.label}
                      className="p-3.5 rounded-xl bg-white border border-primary/20 shadow-xs"
                    >
                      <p className="font-display text-2xl font-bold text-primary" dir="ltr">
                        {m.value}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">{m.label}</p>
                    </div>
                  ))}
                </div>

                <div className="space-y-2.5">
                  {blueprint.changes.map((step, idx) => {
                    const isFocused = activeStepIdx === idx;
                    return (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => setActiveStepIdx(idx)}
                        className={`w-full text-start p-4 rounded-xl border transition-all ${
                          isFocused
                            ? "bg-white border-primary shadow-[0_10px_28px_-12px_rgba(255,90,31,0.3)]"
                            : "bg-white/70 border-border opacity-75 hover:opacity-100"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-xs font-semibold text-foreground">
                            {step.id} · {step.label}
                          </span>
                          {isFocused && (
                            <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                          )}
                        </div>
                        <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                          {step.shippedFix}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Active Step Impact Bar & Links */}
          <div className="mt-6 pt-5 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-full">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>
                {activeStep.id} Impact: {activeStep.impact}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-sm font-semibold">
              <Link
                to={l(`/case-studies/${blueprint.caseStudySlug}`)}
                className="inline-flex items-center gap-1.5 text-foreground hover:text-primary transition-colors"
              >
                Read {blueprint.client} case study <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to={l(`/services/${blueprint.serviceSlug}`)}
                className="text-xs text-primary hover:underline"
              >
                View related service →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GrowthAnatomyStudio;
