import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Pencil, X } from "lucide-react";
import { useLocale } from "@/lib/locale";

interface WalkthroughScenario {
  id: string;
  tabLabel: string;
  tag: string;
  findingTitle: string;
  findingText: string;
  reasoningTitle: string;
  reasoningText: string;
  deliverableTitle: string;
  deliverableText: string;
  metricBadge: string;
  serviceSlug: string;
}

const SCENARIOS: WalkthroughScenario[] = [
  {
    id: "seo-aeo",
    tabLabel: "01 Technical SEO & AEO",
    tag: "ORGANIC & AI SEARCH",
    findingTitle: "Client-rendered pages invisible to crawlers",
    findingText:
      "Raw HTML returned 31 characters, shared a single title tag across every route, and lacked Organization, Service, and FAQPage schema.",
    reasoningTitle: "Fix crawlability before buying content",
    reasoningText:
      "Google, ChatGPT, and Perplexity quote pages they can read on first byte. Pre-rendering every route and pairing 40–60 word direct answers with FAQ schema lifts both SEO and AI citations.",
    deliverableTitle: "Pre-rendered HTML + Schema + Sitemap",
    deliverableText:
      "Shipped 159 pre-rendered routes, unique canonicals & titles, XML sitemap, llms.txt, and answer-first openings ready for Google AI Overviews.",
    metricBadge: "100% Indexable HTML",
    serviceSlug: "seo",
  },
  {
    id: "meta-ads",
    tabLabel: "02 Meta Ads Funnels",
    tag: "PAID SOCIAL",
    findingTitle: "High CPL & creative fatigue above 3.5 frequency",
    findingText:
      "Broad interest campaigns were sending cold clicks to a slow homepage, pushing cost per lead up while sales teams chased unqualified forms.",
    reasoningTitle: "Match destination to buyer friction",
    reasoningText:
      "For skincare & local services, Click-to-WhatsApp paired with educational Reels converts fast. For B2B & real estate, pre-qualified landing pages with Conversions API win on SQL quality.",
    deliverableTitle: "Reels Creative Matrix + CAPI Tracking",
    deliverableText:
      "Launched 3-angle Reels & static creative sprints with Conversions API verification—achieving ₹39.58 per conversation across 290 chats for Dermatiqua.",
    metricBadge: "₹39.58 / Conversation",
    serviceSlug: "meta-ads",
  },
  {
    id: "google-ppc",
    tabLabel: "03 Google Search PPC",
    tag: "HIGH-INTENT SEARCH",
    findingTitle: "Budget leaking into non-commercial terms",
    findingText:
      "Broad-match keywords triggered free-DIY, job-seeker, and student searches that drained 35%+ of monthly Google Ads spend.",
    reasoningTitle: "Negative hygiene before bid scaling",
    reasoningText:
      "Exact and phrase-match intent groups combined with weekly search-term pruning protect budget for buyers actively comparing vendors or requesting quotes.",
    deliverableTitle: "Intent Ad Groups + GTM Call/Form Tracking",
    deliverableText:
      "Restructured Search campaigns with industry negative lists, Responsive Search Ads, and verified GA4 Enhanced Conversions.",
    metricBadge: "Zero Wasted Broad Clicks",
    serviceSlug: "google-ads",
  },
  {
    id: "web-cro",
    tabLabel: "04 Conversion Websites",
    tag: "WEB & UX",
    findingTitle: "Mobile hero overlap & 5s+ legacy load times",
    findingText:
      "Desktop visuals overlapped mobile headlines at 375px, blocking CTAs while oversized PNG assets stalled Largest Contentful Paint.",
    reasoningTitle: "Clarity & speed beat visual clutter",
    reasoningText:
      "Over 75% of ad clicks arrive on mobile. Stacking visuals cleanly, anchoring one crisp H1, and compressing media under 2.5s LCP immediately lifts inquiry conversion.",
    deliverableTitle: "Mobile-First Build + Sticky Action Bar",
    deliverableText:
      "Delivered sub-2s responsive pages with clear above-the-fold CTAs and one-tap Call / WhatsApp / Book Call mobile navigation.",
    metricBadge: "1.8s Mobile Load",
    serviceSlug: "website-design",
  },
  {
    id: "brand-system",
    tabLabel: "05 Brand Systems",
    tag: "IDENTITY & TRUST",
    findingTitle: "Inconsistent visuals across deck, web & social",
    findingText:
      "Mismatched logo boxes, placeholder stock images, and shifting typography made international buyers hesitate before booking a call.",
    reasoningTitle: "Consistent visual grammar signals scale",
    reasoningText:
      "Global B2B and D2C buyers judge credibility in seconds. A unified logo suite, colour hierarchy, and monochrome partner strips turn browsers into serious inquiries.",
    deliverableTitle: "Logo Suite + Guidelines + Social Kit",
    deliverableText:
      "Delivered complete vector brand books, social templates, and consistent UI tokens across 60+ brand identity launches.",
    metricBadge: "60+ Brand Systems",
    serviceSlug: "branding",
  },
  {
    id: "email-retention",
    tabLabel: "06 Retention & Email",
    tag: "LIFECYCLE",
    findingTitle: "Paying twice to re-acquire past buyers",
    findingText:
      "Stores and clinics relied 100% on paid ads for repeat orders while brochure downloads and abandoned carts received zero follow-up.",
    reasoningTitle: "Owned flows compound every ad click",
    reasoningText:
      "Automated welcome, cart-recovery, and post-consultation email sequences convert warm intent at near-zero marginal media cost once SPF/DKIM/DMARC are aligned.",
    deliverableTitle: "Klaviyo / HubSpot Automated Flows",
    deliverableText:
      "Built segmented welcome, abandoned-cart, and B2B lead-nurture sequences that bring customers back automatically.",
    metricBadge: "Higher Repeat LTV",
    serviceSlug: "email-marketing",
  },
];

interface QueueItem {
  id: string;
  bucket: string;
  title: string;
  draft: string;
  rationale: string;
  status: "pending" | "approved" | "skipped";
}

const INITIAL_QUEUE: QueueItem[] = [
  {
    id: "q1",
    bucket: "TECHNICAL SEO",
    title: "Deploy FAQPage & Service JSON-LD across 23 industry pages",
    draft: "Publish structured schema and 50-word answer-first summaries on Dental, Healthcare, Real Estate, and SaaS landing pages.",
    rationale: "Matches exact buyer questions in Google AI Overviews and ChatGPT search citations.",
    status: "pending",
  },
  {
    id: "q2",
    bucket: "META ADS",
    title: "Rotate fresh Reels hook for Dermatiqua consultation funnel",
    draft: "Launch 3 ingredient-education Reels targeting 25–42 age group with Click-to-WhatsApp optimization.",
    rationale: "Frequency reached 3.29—refreshing top-of-funnel creative keeps conversation cost near ₹39.58.",
    status: "pending",
  },
  {
    id: "q3",
    bucket: "CONVERSION UX",
    title: "Enable 48-hour RFP audit form on Contact & Service pages",
    draft: "Route website URL + monthly budget bracket directly to Mumbai strategy desk with 1-business-day SLA.",
    rationale: "Qualifies scope upfront across INR, USD, AED, and GBP before the discovery call.",
    status: "pending",
  },
];

const AgencyWalkthrough = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [queue, setQueue] = useState<QueueItem[]>(INITIAL_QUEUE);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");
  const { l } = useLocale();

  const current = SCENARIOS[activeIdx];

  const handleDecision = (id: string, status: "approved" | "skipped") => {
    setQueue((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
    if (editingId === id) setEditingId(null);
  };

  const startEdit = (item: QueueItem) => {
    setEditingId(item.id);
    setEditValue(item.draft);
  };

  const saveEdit = (id: string) => {
    setQueue((prev) =>
      prev.map((item) => (item.id === id ? { ...item, draft: editValue } : item))
    );
    setEditingId(null);
  };

  const approvedCount = queue.filter((q) => q.status === "approved").length;

  return (
    <section className="py-20 bg-[#0a0a0a]/95 backdrop-blur-md text-white border-y border-white/10">
      <div className="container mx-auto px-6">
        {/* Curivox-inspired section grammar: hairline + mono eyebrow + right counter */}
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/10 mb-8">
          <span className="mono-label text-primary">— SEE OUR PACK WORK</span>
          <span className="mono-label text-white/50">06 CORE PLAYBOOKS</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight max-w-3xl">
            <span className="text-white/50">No guesswork.</span>{" "}
            <span>See how strategy turns into shipped growth.</span>
          </h2>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setActiveIdx((i) => (i - 1 + SCENARIOS.length) % SCENARIOS.length)}
              aria-label="Previous playbook"
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <span className="mono-label text-white/75 min-w-[64px] text-center">
              0{activeIdx + 1} / 0{SCENARIOS.length}
            </span>
            <button
              type="button"
              onClick={() => setActiveIdx((i) => (i + 1) % SCENARIOS.length)}
              aria-label="Next playbook"
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 6-Tab Scripted Walkthrough Card */}
        <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-5 sm:p-8 mb-10">
          <div className="flex flex-wrap gap-2 pb-6 border-b border-white/10 mb-7">
            {SCENARIOS.map((sc, idx) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                  activeIdx === idx
                    ? "bg-primary text-white border-primary shadow-[0_6px_20px_-4px_rgba(255,90,31,0.6)]"
                    : "bg-white/5 text-white/70 border-white/10 hover:text-white hover:border-white/30"
                }`}
              >
                {sc.tabLabel}
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
              <span className="mono-label text-white/50 block mb-2">01 · WHAT WE FOUND</span>
              <h3 className="font-display font-bold text-lg text-white mb-2">
                {current.findingTitle}
              </h3>
              <p className="text-sm text-white/70 leading-relaxed">{current.findingText}</p>
            </div>

            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
              <span className="mono-label text-white/50 block mb-2">
                02 · WHY THIS, NOT GUESSWORK
              </span>
              <h3 className="font-display font-bold text-lg text-white mb-2">
                {current.reasoningTitle}
              </h3>
              <p className="text-sm text-white/70 leading-relaxed">{current.reasoningText}</p>
            </div>

            {/* Highlighted output box with orange left border */}
            <div className="p-6 rounded-2xl bg-[#FFF9F5] text-[#0a0a0a] border-l-4 border-l-primary shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="mono-label text-primary">03 · WHAT WE SHIPPED</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-[11px] font-bold">
                    {current.metricBadge}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-[#0a0a0a] mb-2">
                  {current.deliverableTitle}
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed">{current.deliverableText}</p>
              </div>
              <Link
                to={l(`/services/${current.serviceSlug}`)}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
              >
                Explore {current.tag} service <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Interactive "Ready for You" Client Approval Queue (inspired by curivoxai.com hero sandbox) */}
        <div className="rounded-3xl bg-[#FFF9F5]/95 text-[#0a0a0a] border border-white/20 p-6 sm:p-8 shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-black/10 mb-6">
            <div>
              <span className="mono-label text-primary block mb-1">INTERACTIVE SPRINT QUEUE</span>
              <h3 className="font-display text-xl sm:text-2xl font-bold">
                Nothing launches without your sign-off
              </h3>
            </div>
            <div className="flex items-center gap-3">
              <span className="mono-label px-3 py-1.5 rounded-full bg-white border border-black/10 text-gray-700">
                {approvedCount} / {queue.length} APPROVED
              </span>
              {approvedCount > 0 && (
                <button
                  type="button"
                  onClick={() => setQueue(INITIAL_QUEUE)}
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  Reset demo
                </button>
              )}
            </div>
          </div>

          <div className="space-y-4">
            {queue.map((item) => {
              const isEditing = editingId === item.id;
              return (
                <div
                  key={item.id}
                  className={`p-5 rounded-2xl border transition-all ${
                    item.status === "approved"
                      ? "bg-emerald-50/80 border-emerald-200"
                      : item.status === "skipped"
                      ? "bg-gray-100/70 border-gray-200 opacity-65"
                      : "bg-white border-black/10"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="mono-label text-primary">{item.bucket}</span>
                    {item.status !== "pending" && (
                      <span
                        className={`mono-label px-2.5 py-0.5 rounded-full ${
                          item.status === "approved"
                            ? "bg-emerald-600 text-white"
                            : "bg-gray-300 text-gray-700"
                        }`}
                      >
                        {item.status === "approved" ? "APPROVED FOR LAUNCH" : "DEFERRED"}
                      </span>
                    )}
                  </div>

                  <h4 className="font-display font-bold text-base text-[#0a0a0a] mb-2">
                    {item.title}
                  </h4>

                  {isEditing ? (
                    <div className="space-y-2 mb-3">
                      <textarea
                        rows={2}
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        className="w-full p-3 rounded-xl border border-primary/50 bg-[#FFF9F5] text-sm text-[#0a0a0a] focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                      <button
                        type="button"
                        onClick={() => saveEdit(item.id)}
                        className="px-4 py-1.5 rounded-full bg-[#0a0a0a] text-white text-xs font-semibold"
                      >
                        Save brief
                      </button>
                    </div>
                  ) : (
                    <p className="text-sm text-gray-700 leading-relaxed mb-3">{item.draft}</p>
                  )}

                  <p className="text-xs text-gray-500 mb-4">
                    <span className="mono-label text-gray-600 mr-2">WHY THIS BRIEF:</span>
                    {item.rationale}
                  </p>

                  {item.status === "pending" && !isEditing && (
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => handleDecision(item.id, "approved")}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-white text-xs font-semibold hover:opacity-90"
                      >
                        <Check className="w-3.5 h-3.5" /> Approve &amp; launch
                      </button>
                      <button
                        type="button"
                        onClick={() => startEdit(item)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-black/15 bg-white text-xs font-semibold text-[#0a0a0a] hover:border-primary"
                      >
                        <Pencil className="w-3.5 h-3.5" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDecision(item.id, "skipped")}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-black/10 text-xs font-medium text-gray-600 hover:bg-gray-100"
                      >
                        <X className="w-3.5 h-3.5" /> Defer
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AgencyWalkthrough;
