import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { useLocale } from "@/lib/locale";

interface PlaybookScenario {
  id: string;
  tabLabel: string;
  channel: string;
  clientExample: string;
  challengeTitle: string;
  challengeText: string;
  executionTitle: string;
  executionText: string;
  outcomeTitle: string;
  outcomeText: string;
  highlights: string[];
  metricBadge: string;
  serviceSlug: string;
}

const PLAYBOOKS: PlaybookScenario[] = [
  {
    id: "seo-aeo",
    tabLabel: "01 Search & AI Visibility",
    channel: "SEO & AEO",
    clientExample: "Athena Global Logistics · B2B",
    challengeTitle: "High-margin trade lanes buried behind thin brochure pages",
    challengeText:
      "Prospects searching for air cargo, sea freight, and UAE–India customs clearance landed on a single generic services list with slow load times and no structured schema.",
    executionTitle: "Corridor landing architecture + structured entities",
    executionText:
      "We built dedicated pages per trade corridor, paired concise buyer answers with Service & Organization schema, and aligned Google Business Profile citations across regions.",
    outcomeTitle: "18+ commercial keywords in Google Top 10",
    outcomeText:
      "Organic search shifted from branded lookups to commercial freight inquiries, lifting qualified B2B quote requests by +145% within 90 days.",
    highlights: ["Trade-lane landing pages", "Structured JSON-LD entities", "Local & international GBP sync"],
    metricBadge: "+145% B2B Inquiries",
    serviceSlug: "seo",
  },
  {
    id: "meta-ads",
    tabLabel: "02 Meta Reels & WhatsApp",
    channel: "PAID SOCIAL",
    clientExample: "Dermatiqua · Health & Beauty",
    challengeTitle: "Rising CPL when cold social clicks hit generic product pages",
    challengeText:
      "Broad interest targeting sent cold shoppers straight to static pages without addressing skincare objections, pushing ad frequency above 3.5 and raising acquisition costs.",
    executionTitle: "Educational Reels matrix + Click-to-WhatsApp routing",
    executionText:
      "We paired short ingredient-education Reels with Conversions API tracking and direct WhatsApp consultation routing, rotating fresh creative hooks every two weeks.",
    outcomeTitle: "290 WhatsApp consultation chats in 60 days",
    outcomeText:
      "Achieved ₹39.58 average cost per conversation and 88 qualified leads across 185,002 campaign impressions while keeping frequency healthy at 3.29.",
    highlights: ["3-angle Reels creative sprints", "Meta Pixel + CAPI verified", "WhatsApp consultation funnel"],
    metricBadge: "₹39.58 / Conversation",
    serviceSlug: "meta-ads",
  },
  {
    id: "google-ppc",
    tabLabel: "03 High-Intent Google Ads",
    channel: "SEARCH PPC",
    clientExample: "Trillium Real Estate · Mumbai",
    challengeTitle: "Search spend leaking into portal-style research clicks",
    challengeText:
      "Broad keywords drew renters and casual browsers alongside serious homebuyers, driving up cost per inquiry while sales teams spent hours chasing low-intent leads.",
    executionTitle: "Exact-match intent clusters + pre-qualification steps",
    executionText:
      "Restructured Google Search around locality and configuration intent with strict negative keyword hygiene, sending traffic to fast project microsites with qualifying questions.",
    outcomeTitle: "3.1x lift in lead-to-site-visit conversion",
    outcomeText:
      "Cut cost per qualified site visit by 38% across 420+ verified inquiries by matching ad copy directly to floor plans, connectivity, and instant visit scheduling.",
    highlights: ["Weekly search-term pruning", "Configuration qualifier steps", "Enhanced conversion tracking"],
    metricBadge: "3.1x Visit Rate",
    serviceSlug: "google-ads",
  },
  {
    id: "web-cro",
    tabLabel: "04 Conversion Web Builds",
    channel: "WEB & UX",
    clientExample: "Shree Hospital · Healthcare",
    challengeTitle: "Patients struggling to book specialists on mobile",
    challengeText:
      "Legacy hospital pages hid doctor schedules inside PDFs and took over 5 seconds to load on cellular connections, causing mobile visitors to drop off before calling.",
    executionTitle: "Department-first mobile architecture & tap-to-book UX",
    executionText:
      "Engineered lightweight department pages with visible doctor timings, local map embeds, and persistent mobile Call / WhatsApp appointment triggers.",
    outcomeTitle: "2.4x monthly patient appointment calls",
    outcomeText:
      "Sub-2-second page loads paired with local specialty SEO propelled Shree Hospital into Top 3 local map pack rankings across core treatments.",
    highlights: ["Sub-2s mobile performance", "Doctor schedule UX cards", "One-tap WhatsApp & call"],
    metricBadge: "2.4x Patient Calls",
    serviceSlug: "website-design",
  },
  {
    id: "brand-system",
    tabLabel: "05 Brand Systems",
    channel: "IDENTITY",
    clientExample: "ORRO & CRUST · Consumer & Tech",
    challengeTitle: "Fragmented visual identity across packaging, web & social",
    challengeText:
      "Growing brands expanding into retail and international buyers often outgrow early ad-hoc logos, leaving decks, storefronts, and packaging feeling disconnected.",
    executionTitle: "Cohesive mark suites, typography & packaging kits",
    executionText:
      "We crafted responsive vector logo systems, defined clear colour and type hierarchies, and delivered ready-to-use social, deck, and packaging templates.",
    outcomeTitle: "60+ brand identity systems launched",
    outcomeText:
      "Unified brand expression across storefronts, pitch materials, and ad creatives helps products command immediate credibility with retail buyers and consumers.",
    highlights: ["Vector logo & monogram suite", "Packaging & deck collateral", "Brand guidelines handover"],
    metricBadge: "60+ Brand Launches",
    serviceSlug: "branding",
  },
  {
    id: "email-retention",
    tabLabel: "06 Retention & Email",
    channel: "LIFECYCLE",
    clientExample: "D2C & B2B Retention Flows",
    challengeTitle: "Paying repeatedly on ads to re-acquire past customers",
    challengeText:
      "Brands generating steady paid traffic often leave repeat orders and stalled inquiries on the table when welcome, cart-recovery, and post-consult emails are missing.",
    executionTitle: "Automated Klaviyo & CRM lifecycle sequences",
    executionText:
      "Configured SPF/DKIM/DMARC authentication, cleaned subscriber lists, and launched segmented welcome, cart-recovery, and replenishment flows.",
    outcomeTitle: "Compounding repeat order revenue",
    outcomeText:
      "Automated flows convert warm subscribers and past buyers at minimal marginal cost while keeping primary-inbox deliverability strong.",
    highlights: ["Domain deliverability setup", "Cart & browse recovery", "Segmented win-back flows"],
    metricBadge: "Higher Repeat LTV",
    serviceSlug: "email-marketing",
  },
];

const AgencyWalkthrough = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const { locale, l } = useLocale();
  const isArabic = locale === "ar-ae";

  const current = PLAYBOOKS[activeIdx];

  return (
    <section className="py-20 bg-[#0a0a0a]/80 backdrop-blur-md text-white border-y border-white/10">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10 mb-8">
          <span className="mono-label text-primary">
            {isArabic ? "منهجية التنفيذ عبر القنوات" : "EXECUTION PLAYBOOKS"}
          </span>
          <span className="mono-label text-white/55">
            {isArabic ? "٦ مسارات نمو" : "06 CORE DISCIPLINES"}
          </span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight">
              {isArabic
                ? "كيف نحول التشخيص التسويقي إلى نتائج قابلة للقياس"
                : "How each channel moves from audit to measurable pipeline"}
            </h2>
            <p className="text-white/70 mt-3 text-base max-w-2xl">
              {isArabic
                ? "اختر التخصص للاطلاع على التحدي الفعلي، طريقة التنفيذ، والأثر المحقق."
                : "Select a channel below to inspect the real bottleneck we diagnose, the execution steps we ship, and the outcome tracked."}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0" dir="ltr">
            <button
              type="button"
              onClick={() => setActiveIdx((i) => (i - 1 + PLAYBOOKS.length) % PLAYBOOKS.length)}
              aria-label="Previous playbook"
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <span className="mono-label text-white/75 min-w-[64px] text-center">
              0{activeIdx + 1} / 0{PLAYBOOKS.length}
            </span>
            <button
              type="button"
              onClick={() => setActiveIdx((i) => (i + 1) % PLAYBOOKS.length)}
              aria-label="Next playbook"
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-5 sm:p-8">
          <div className="flex flex-wrap gap-2 pb-6 border-b border-white/10 mb-7">
            {PLAYBOOKS.map((sc, idx) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                  activeIdx === idx
                    ? "bg-primary text-white border-primary shadow-[0_6px_20px_-4px_rgba(255,90,31,0.55)]"
                    : "bg-white/5 text-white/75 border-white/10 hover:text-white hover:border-white/30"
                }`}
              >
                {sc.tabLabel}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <span className="text-xs font-semibold text-white/60 uppercase tracking-wider">
              {current.channel} · {current.clientExample}
            </span>
            <span className="px-3 py-1 rounded-full bg-primary/15 border border-primary/30 text-primary text-xs font-semibold">
              {current.metricBadge}
            </span>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
              <span className="mono-label text-white/50 block mb-2">01 · THE BOTTLENECK</span>
              <h3 className="font-display font-bold text-lg text-white mb-2">
                {current.challengeTitle}
              </h3>
              <p className="text-sm text-white/70 leading-relaxed">{current.challengeText}</p>
            </div>

            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
              <span className="mono-label text-white/50 block mb-2">02 · EXECUTION</span>
              <h3 className="font-display font-bold text-lg text-white mb-2">
                {current.executionTitle}
              </h3>
              <p className="text-sm text-white/70 leading-relaxed">{current.executionText}</p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FFF9F5] text-[#0a0a0a] border-s-4 border-s-primary shadow-xl flex flex-col justify-between">
              <div>
                <span className="mono-label text-primary block mb-2">03 · SHIPPED OUTCOME</span>
                <h3 className="font-display font-bold text-lg text-[#0a0a0a] mb-2">
                  {current.outcomeTitle}
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed mb-4">{current.outcomeText}</p>
                <ul className="space-y-1.5">
                  {current.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs font-medium text-gray-800">
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                to={l(`/services/${current.serviceSlug}`)}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
              >
                Explore {current.channel.toLowerCase()} scope <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AgencyWalkthrough;
