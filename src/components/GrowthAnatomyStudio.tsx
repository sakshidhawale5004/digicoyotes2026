import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  MoveHorizontal,
  SlidersHorizontal,
} from "lucide-react";
import { useLocale } from "@/lib/locale";

interface AnatomyHotspot {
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
  beforeBlocks: { title: string; status: string }[];
  afterTitle: string;
  afterMetrics: { label: string; value: string }[];
  afterBlocks: { title: string; status: string }[];
  hotspots: AnatomyHotspot[];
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
    resultSub: "B2B freight quote inquiries in 90 days",
    beforeTitle: "Legacy Brochure Website",
    beforeMetrics: [
      { label: "Mobile Load", value: "5.2s" },
      { label: "Top-10 Terms", value: "2" },
    ],
    beforeBlocks: [
      { title: "Single generic Services list", status: "No air/sea/customs landing URLs" },
      { title: "Contact info buried in footer", status: "No dedicated RFP lane capture" },
      { title: "Missing Service & Local schema", status: "Zero rich search entity signals" },
    ],
    afterTitle: "Corridor Search Architecture",
    afterMetrics: [
      { label: "Mobile Load", value: "1.8s" },
      { label: "Top-10 Terms", value: "18+" },
    ],
    afterBlocks: [
      { title: "Dedicated Air, Sea & Customs lanes", status: "Built for India–UAE commercial queries" },
      { title: "Instant Trade-Lane Quote Form", status: "Direct RFP routing above the fold" },
      { title: "Verified Organization + Service Schema", status: "Structured metadata & clean URLs" },
    ],
    hotspots: [
      {
        id: "01",
        label: "Corridor Landing Pages",
        legacyIssue: "All freight capabilities lived on one generic page.",
        shippedFix: "Separated Air Freight, Sea Cargo, Warehousing, and Customs into dedicated search landing pages.",
        impact: "Ranked 18+ commercial freight terms in Top 10",
      },
      {
        id: "02",
        label: "Page Speed & Mobile UX",
        legacyIssue: "Heavy legacy scripts delayed mobile first paint to 5.2 seconds.",
        shippedFix: "Rebuilt front-end assets and streamlined critical layout hierarchy down to 1.8 seconds.",
        impact: "Lower mobile bounce from B2B Search clicks",
      },
      {
        id: "03",
        label: "RFP Conversion Flow",
        legacyIssue: "Buyers had to hunt for an email address to request rates.",
        shippedFix: "Embedded trade-lane quote selectors directly inside each freight service page.",
        impact: "+145% increase in qualified B2B inquiries",
      },
    ],
  },
  {
    id: "dermatiqua-meta",
    tab: "Meta Ads & WhatsApp",
    client: "Dermatiqua",
    market: "India D2C & Consults",
    caseStudySlug: "dermatiqua",
    serviceSlug: "meta-ads",
    headlineResult: "₹39.58",
    resultSub: "Average cost per WhatsApp consultation",
    beforeTitle: "Unsegmented Cold Traffic",
    beforeMetrics: [
      { label: "Frequency", value: "4.1x+" },
      { label: "Tracking", value: "Pixel Only" },
    ],
    beforeBlocks: [
      { title: "Cold clicks sent to generic homepage", status: "High drop-off before consultation" },
      { title: "Single static creative format", status: "Audience fatigue raised CPL weekly" },
      { title: "Browser-only event firing", status: "Missing WhatsApp conversion feedback" },
    ],
    afterTitle: "Reels-to-WhatsApp Funnel",
    afterMetrics: [
      { label: "Conversations", value: "290" },
      { label: "Qualified Leads", value: "88" },
    ],
    afterBlocks: [
      { title: "3-Angle Educational Reels Matrix", status: "Hook rotation kept frequency at 3.29" },
      { title: "Click-to-WhatsApp Consultation Flow", status: "Instant skin-concern triage in chat" },
      { title: "Meta Pixel + Conversions API", status: "Clean server-side optimization loop" },
    ],
    hotspots: [
      {
        id: "01",
        label: "Creative Hook Rotation",
        legacyIssue: "Static promos exhausted narrow skincare audiences fast.",
        shippedFix: "Launched short-form ingredient & problem-solution Reels refreshed in bi-weekly sprints.",
        impact: "185,002 impressions with 56,270 unique reach",
      },
      {
        id: "02",
        label: "Destination Split Testing",
        legacyIssue: "Long web forms created friction for mobile Instagram shoppers.",
        shippedFix: "Tested Click-to-WhatsApp vs. Lead Forms to match consultation buyer intent.",
        impact: "290 direct chats at ₹39.58 per conversation",
      },
      {
        id: "03",
        label: "CAPI Signal Hygiene",
        legacyIssue: "Browser cookies alone missed attribution across mobile devices.",
        shippedFix: "Paired Pixel with Conversions API and audience exclusions to cut repeat waste.",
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
      { label: "Booking", value: "Multi-step" },
    ],
    beforeBlocks: [
      { title: "Doctor schedules trapped in PDFs", status: "Unreadable on mobile phones" },
      { title: "Unclaimed specialty search terms", status: "Lost nearby emergency & OPD traffic" },
      { title: "Buried landline contact number", status: "No sticky tap-to-call on mobile" },
    ],
    afterTitle: "Patient-First Discovery UX",
    afterMetrics: [
      { label: "Map Pack", value: "Top 3" },
      { label: "Organic Reach", value: "+210%" },
    ],
    afterBlocks: [
      { title: "Dedicated Specialty & Doctor Cards", status: "Clear OPD timings & FAQ structured data" },
      { title: "Google Business Profile Optimization", status: "Localized categories & review flow" },
      { title: "One-Tap Call & WhatsApp Booking", status: "Frictionless mobile appointment actions" },
    ],
    hotspots: [
      {
        id: "01",
        label: "Specialty Department Pages",
        legacyIssue: "Patients searching nearby treatments saw only a generic home URL.",
        shippedFix: "Structured individual specialty pages with physician credentials and Medical schema.",
        impact: "Top 3 Google Map Pack rankings across core departments",
      },
      {
        id: "02",
        label: "OPD & Mobile Schedule UX",
        legacyIssue: "Scanned schedule images forced patients to pinch-zoom on phones.",
        shippedFix: "Replaced static files with scannable HTML doctor cards and visiting hours.",
        impact: "+210% growth in organic patient search impressions",
      },
      {
        id: "03",
        label: "Instant Appointment Triggers",
        legacyIssue: "Forms required too many fields before confirming visit availability.",
        shippedFix: "Added prominent click-to-call and WhatsApp appointment routing on mobile.",
        impact: "2.4x increase in monthly patient calls",
      },
    ],
  },
];

const GrowthAnatomyStudio = () => {
  const [activeId, setActiveId] = useState<string>(BLUEPRINTS[0].id);
  const [split, setSplit] = useState<number>(48);
  const [activeHotspotIdx, setActiveHotspotIdx] = useState<number>(0);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { locale, l } = useLocale();
  const isArabic = locale === "ar-ae";

  const blueprint = BLUEPRINTS.find((b) => b.id === activeId) ?? BLUEPRINTS[0];
  const activeHotspot = blueprint.hotspots[activeHotspotIdx] ?? blueprint.hotspots[0];

  const updatePosition = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(92, Math.max(8, raw));
    setSplit(Math.round(clamped));
  };

  const handleSelectBlueprint = (id: string) => {
    setActiveId(id);
    setActiveHotspotIdx(0);
    setSplit(48);
  };

  return (
    <section
      aria-labelledby="anatomy-studio-heading"
      className="py-20 md:py-24 bg-[#f8f7f5]/80 backdrop-blur-[3px] border-y border-border/80"
    >
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-3">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>
                {isArabic ? "مختبر مقارنة التحول الرقمي" : "INTERACTIVE BEFORE / AFTER LAB"}
              </span>
            </div>
            <h2
              id="anatomy-studio-heading"
              className="font-display text-3xl md:text-5xl font-bold text-foreground leading-[1.1]"
            >
              {isArabic
                ? "اسحب المؤشر لمقارنة الموقع القديم بالنسخة المحسّنة"
                : "Drag the lens to inspect what we actually fix"}
            </h2>
            <p className="text-muted-foreground mt-4 text-base md:text-lg leading-relaxed">
              {isArabic
                ? "اختر دراسة حالة واسحب الخط الفاصل لاستعراض التغييرات التقنية والتسويقية التي صنعت الفارق."
                : "Pick a real client model below and slide across the canvas to compare the legacy bottleneck against the engineered Digital Coyotes build."}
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

        <div className="grid lg:grid-cols-12 gap-7 items-stretch">
          {/* Draggable Before/After Visual Comparator */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="rounded-3xl bg-white border border-border p-4 sm:p-5 shadow-sm flex-1 flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-border/80">
                <div>
                  <p className="font-display font-bold text-base sm:text-lg text-foreground">
                    {blueprint.client}
                  </p>
                  <p className="text-xs text-muted-foreground">{blueprint.market}</p>
                </div>

                <div className="flex items-center gap-1.5 text-xs" dir="ltr">
                  <button
                    type="button"
                    onClick={() => setSplit(85)}
                    className={`px-3 py-1 rounded-full font-semibold border transition-colors ${
                      split >= 75
                        ? "bg-rose-50 border-rose-200 text-rose-700"
                        : "bg-[#f8f7f5] border-border text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Before
                  </button>
                  <button
                    type="button"
                    onClick={() => setSplit(50)}
                    className={`px-3 py-1 rounded-full font-semibold border transition-colors ${
                      split > 25 && split < 75
                        ? "bg-[#0a0a0a] border-[#0a0a0a] text-white"
                        : "bg-[#f8f7f5] border-border text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    50 / 50
                  </button>
                  <button
                    type="button"
                    onClick={() => setSplit(14)}
                    className={`px-3 py-1 rounded-full font-semibold border transition-colors ${
                      split <= 25
                        ? "bg-primary/10 border-primary/30 text-primary"
                        : "bg-[#f8f7f5] border-border text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    After
                  </button>
                </div>
              </div>

              {/* Interactive Split Viewport */}
              <div
                ref={containerRef}
                dir="ltr"
                onPointerDown={(e) => {
                  setIsDragging(true);
                  e.currentTarget.setPointerCapture(e.pointerId);
                  updatePosition(e.clientX);
                }}
                onPointerMove={(e) => {
                  if (isDragging) updatePosition(e.clientX);
                }}
                onPointerUp={() => setIsDragging(false)}
                onPointerCancel={() => setIsDragging(false)}
                className="relative flex-1 min-h-[360px] sm:min-h-[390px] rounded-2xl overflow-hidden border border-border select-none cursor-ew-resize touch-none bg-[#FFF9F5]"
              >
                {/* AFTER LAYER (Base full-width) */}
                <div className="absolute inset-0 p-5 sm:p-6 bg-gradient-to-br from-[#FFF9F5] via-white to-[#FFF2E8] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-semibold uppercase tracking-wider">
                        <CheckCircle2 className="w-3.5 h-3.5" /> After · Engineered Build
                      </span>
                      <span className="text-xs font-semibold text-primary">
                        {blueprint.afterTitle}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-5">
                      {blueprint.afterMetrics.map((m) => (
                        <div
                          key={m.label}
                          className="p-3.5 rounded-xl bg-white border border-primary/20 shadow-xs"
                        >
                          <p className="font-display text-2xl font-bold text-primary">{m.value}</p>
                          <p className="text-[11px] font-medium text-muted-foreground">{m.label}</p>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-2.5">
                      {blueprint.afterBlocks.map((block) => (
                        <div
                          key={block.title}
                          className="p-3 rounded-xl bg-white border border-border flex items-start gap-2.5 shadow-2xs"
                        >
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <div>
                            <p className="text-xs sm:text-sm font-semibold text-foreground leading-tight">
                              {block.title}
                            </p>
                            <p className="text-[11px] text-muted-foreground mt-0.5">
                              {block.status}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 mt-4 border-t border-border/70 flex items-center justify-between text-xs font-semibold text-foreground">
                    <span>Verified GA4 + CAPI Attribution</span>
                    <span className="text-primary">{blueprint.headlineResult}</span>
                  </div>
                </div>

                {/* BEFORE LAYER (Clipped by slider percentage) */}
                <div
                  className="absolute inset-0 p-5 sm:p-6 bg-[#171616] text-white flex flex-col justify-between"
                  style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/15 border border-rose-400/30 text-rose-300 text-[11px] font-semibold uppercase tracking-wider">
                        <AlertTriangle className="w-3.5 h-3.5" /> Before · Legacy State
                      </span>
                      <span className="text-xs font-semibold text-white/60">
                        {blueprint.beforeTitle}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-5">
                      {blueprint.beforeMetrics.map((m) => (
                        <div
                          key={m.label}
                          className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10"
                        >
                          <p className="font-display text-2xl font-bold text-rose-300">{m.value}</p>
                          <p className="text-[11px] font-medium text-white/60">{m.label}</p>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-2.5">
                      {blueprint.beforeBlocks.map((block) => (
                        <div
                          key={block.title}
                          className="p-3 rounded-xl bg-white/[0.04] border border-white/10 flex items-start gap-2.5"
                        >
                          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                          <div>
                            <p className="text-xs sm:text-sm font-semibold text-white/90 leading-tight">
                              {block.title}
                            </p>
                            <p className="text-[11px] text-white/55 mt-0.5">{block.status}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 mt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/60">
                    <span>Unattributed Funnel Leaks</span>
                    <span className="text-rose-300 font-semibold">High Drop-Off</span>
                  </div>
                </div>

                {/* Vertical Split Divider & Grip Handle */}
                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-primary shadow-[0_0_16px_rgba(255,90,31,0.8)] pointer-events-none"
                  style={{ left: `${split}%` }}
                >
                  <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-primary text-white shadow-lg border-2 border-white flex items-center justify-center">
                    <MoveHorizontal className="w-4 h-4" />
                  </div>
                </div>

                {/* Accessible Range Control */}
                <input
                  type="range"
                  min={8}
                  max={92}
                  value={split}
                  onChange={(e) => setSplit(Number(e.target.value))}
                  aria-label="Slide to compare before and after build"
                  className="sr-only"
                />
              </div>
            </div>
          </div>

          {/* Right Panel: Clickable Architecture Breakdown */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl bg-white border border-border p-6 sm:p-7 shadow-sm">
            <div>
              <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-border">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                    Measured Outcome
                  </p>
                  <p className="font-display text-4xl sm:text-5xl font-bold text-foreground mt-1" dir="ltr">
                    {blueprint.headlineResult}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">{blueprint.resultSub}</p>
                </div>
              </div>

              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground mb-3">
                  Architecture Changes ({blueprint.hotspots.length})
                </p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {blueprint.hotspots.map((spot, idx) => (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveHotspotIdx(idx)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                        activeHotspotIdx === idx
                          ? "bg-[#FFF3EC] border-primary text-primary"
                          : "bg-[#f8f7f5] border-border text-foreground/80 hover:border-primary/40"
                      }`}
                    >
                      <span className="font-bold">{spot.id}</span>
                      <span>{spot.label}</span>
                    </button>
                  ))}
                </div>

                <div className="rounded-2xl bg-[#f8f7f5] border border-border p-5 space-y-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-rose-600 mb-1">
                      What Held Growth Back
                    </p>
                    <p className="text-sm text-foreground/85 leading-relaxed">
                      {activeHotspot.legacyIssue}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-border/80">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-primary mb-1">
                      What We Shipped
                    </p>
                    <p className="text-sm text-foreground leading-relaxed">
                      {activeHotspot.shippedFix}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-border/80 flex items-center gap-2 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{activeHotspot.impact}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-border flex flex-wrap items-center justify-between gap-3">
              <Link
                to={l(`/case-studies/${blueprint.caseStudySlug}`)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground hover:text-primary transition-colors"
              >
                Read {blueprint.client} case study <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to={l(`/services/${blueprint.serviceSlug}`)}
                className="text-xs font-semibold text-primary hover:underline"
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
