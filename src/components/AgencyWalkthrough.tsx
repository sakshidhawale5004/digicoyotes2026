import { useState } from "react";
import { useLocale } from "@/lib/locale";

interface ProcessStep {
  num: string;
  title: string;
  desc: string;
}

const STEPS: ProcessStep[] = [
  {
    num: "01",
    title: "Discover",
    desc: "We audit search demand, site speed, and funnel gaps thoroughly.",
  },
  {
    num: "02",
    title: "Analysis",
    desc: "Structured competitor benchmarks and conversion data guide priorities.",
  },
  {
    num: "03",
    title: "Strategy",
    desc: "Coordinated web, SEO/AEO, and ad roadmaps tailored to pipeline goals.",
  },
  {
    num: "04",
    title: "Execution",
    desc: "Precise builds with transparent communication.",
  },
  {
    num: "05",
    title: "Optimisation",
    desc: "Continuous CRO experiments, creative refreshes, and reporting.",
  },
];

const StepIllustration = ({ stepNum }: { stepNum: string }) => {
  switch (stepNum) {
    case "01":
      return (
        <svg viewBox="0 0 240 200" fill="none" className="w-full h-full">
          <rect x="34" y="34" width="110" height="82" rx="8" stroke="#0a0a0a" strokeWidth="1.4" />
          <line x1="48" y1="54" x2="112" y2="54" stroke="#0a0a0a" strokeWidth="1.4" />
          <line x1="48" y1="70" x2="96" y2="70" stroke="#0a0a0a" strokeWidth="1.2" />
          <line x1="48" y1="86" x2="84" y2="86" stroke="#0a0a0a" strokeWidth="1.2" />
          <circle cx="148" cy="110" r="34" stroke="#0a0a0a" strokeWidth="1.6" fill="#ff5a1f" />
          <circle cx="148" cy="110" r="22" stroke="#0a0a0a" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1="172" y1="134" x2="202" y2="164" stroke="#0a0a0a" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="52" cy="148" r="7" stroke="#0a0a0a" strokeWidth="1.2" />
          <circle cx="186" cy="46" r="5" stroke="#0a0a0a" strokeWidth="1.2" />
        </svg>
      );
    case "02":
      return (
        <svg viewBox="0 0 240 200" fill="none" className="w-full h-full">
          <rect x="32" y="36" width="176" height="122" rx="10" stroke="#0a0a0a" strokeWidth="1.5" />
          <line x1="32" y1="62" x2="208" y2="62" stroke="#0a0a0a" strokeWidth="1.2" />
          <rect x="52" y="106" width="22" height="36" rx="3" stroke="#0a0a0a" strokeWidth="1.4" />
          <rect x="86" y="88" width="22" height="54" rx="3" stroke="#0a0a0a" strokeWidth="1.4" />
          <rect x="120" y="96" width="22" height="46" rx="3" stroke="#0a0a0a" strokeWidth="1.4" />
          <rect x="154" y="76" width="22" height="66" rx="3" stroke="#0a0a0a" strokeWidth="1.4" />
          <path d="M56 84 L96 72 L130 82 L166 68" stroke="#0a0a0a" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="56" cy="84" r="3" fill="#0a0a0a" />
          <circle cx="96" cy="72" r="3" fill="#0a0a0a" />
          <circle cx="130" cy="82" r="3" fill="#0a0a0a" />
          <circle cx="166" cy="68" r="3" fill="#0a0a0a" />
        </svg>
      );
    case "03":
      return (
        <svg viewBox="0 0 240 200" fill="none" className="w-full h-full">
          <circle cx="62" cy="64" r="16" stroke="#0a0a0a" strokeWidth="1.5" />
          <circle cx="176" cy="56" r="14" stroke="#0a0a0a" strokeWidth="1.5" />
          <circle cx="120" cy="142" r="20" stroke="#0a0a0a" strokeWidth="1.5" />
          <rect x="102" y="42" width="38" height="28" rx="5" stroke="#0a0a0a" strokeWidth="1.4" />
          <path d="M77 72 L106 126" stroke="#0a0a0a" strokeWidth="1.4" strokeDasharray="4 4" />
          <path d="M165 68 L134 126" stroke="#0a0a0a" strokeWidth="1.4" />
          <path d="M78 60 L102 56" stroke="#0a0a0a" strokeWidth="1.3" />
          <path d="M140 56 L162 56" stroke="#0a0a0a" strokeWidth="1.3" />
          <path d="M113 142 L119 148 L129 136" stroke="#0a0a0a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "04":
      return (
        <svg viewBox="0 0 240 200" fill="none" className="w-full h-full">
          {/* Left floating UI wireframe */}
          <path d="M26 42 L82 28 L86 80 L32 90 Z" stroke="#0a0a0a" strokeWidth="1.3" />
          <rect x="38" y="48" width="18" height="10" rx="2" stroke="#0a0a0a" strokeWidth="1.1" />
          <circle cx="68" cy="48" r="5" stroke="#0a0a0a" strokeWidth="1.1" />
          {/* Top-right floating wireframe with code brackets */}
          <path d="M150 30 L212 42 L206 94 L144 82 Z" stroke="#0a0a0a" strokeWidth="1.3" />
          <line x1="156" y1="54" x2="196" y2="60" stroke="#0a0a0a" strokeWidth="1.1" />
          <circle cx="176" cy="74" r="4" stroke="#0a0a0a" strokeWidth="1.1" />
          {/* Code tag chip */}
          <circle cx="122" cy="36" r="12" stroke="#0a0a0a" strokeWidth="1.2" />
          <path d="M117 36 L120 33 M117 36 L120 39 M127 36 L124 33 M127 36 L124 39" stroke="#0a0a0a" strokeWidth="1.2" strokeLinecap="round" />
          {/* Developer bust & laptop matching 1st ss */}
          <circle cx="118" cy="68" r="14" stroke="#0a0a0a" strokeWidth="1.6" />
          <path d="M106 64 C110 56, 126 56, 130 64" stroke="#0a0a0a" strokeWidth="1.4" />
          <path d="M90 108 C92 90, 144 90, 146 108" stroke="#0a0a0a" strokeWidth="1.6" />
          <path d="M74 108 L142 108 L152 146 L82 146 Z" fill="#ff5a1f" stroke="#0a0a0a" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M58 146 L166 146 L176 154 L48 154 Z" stroke="#0a0a0a" strokeWidth="1.4" strokeLinejoin="round" />
          {/* Bottom curve ribbon */}
          <path d="M52 162 Q120 184 188 158" stroke="#0a0a0a" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M62 170 Q120 190 178 166" stroke="#0a0a0a" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );
    case "05":
    default:
      return (
        <svg viewBox="0 0 240 200" fill="none" className="w-full h-full">
          <circle cx="120" cy="96" r="48" stroke="#0a0a0a" strokeWidth="1.5" strokeDasharray="6 5" />
          <circle cx="120" cy="96" r="30" stroke="#0a0a0a" strokeWidth="1.5" />
          <path d="M98 110 L114 94 L126 104 L144 80" stroke="#0a0a0a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M134 80 L144 80 L144 90" stroke="#0a0a0a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M120 34 L120 48 M120 144 L120 158 M58 96 L72 96 M168 96 L182 96" stroke="#0a0a0a" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
  }
};

const AgencyWalkthrough = () => {
  const [activeIdx, setActiveIdx] = useState(3);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const { locale } = useLocale();
  const isArabic = locale === "ar-ae";

  const visibleActiveIdx = hoveredIdx !== null ? hoveredIdx : activeIdx;

  return (
    <section className="py-16 md:py-24 bg-[#f5f5f5]">
      <div className="container mx-auto px-6 mb-12 md:mb-14 text-center">
        <p className="section-label mb-3">
          {isArabic ? "منهجية التنفيذ عبر القنوات" : "THE PROCESS"}
        </p>
        <h2 className="font-display font-normal text-3xl sm:text-5xl md:text-[56px] leading-[1.12] tracking-[-0.015em] text-black max-w-4xl mx-auto">
          {isArabic
            ? "كيف نحول التشخيص التسويقي إلى نتائج قابلة للقياس"
            : "How each channel moves from audit to measurable pipeline"}
        </h2>
        <p className="mt-3 text-base text-black/45">
          {isArabic ? "كيف نخطط وننفذ كل مشروع" : "How we plan and execute every channel"}
        </p>
      </div>

      {/* Phitany 5-Card Interactive Workflow Strip (1st ss) */}
      <div className="flex flex-col lg:flex-row gap-2.5 px-3 sm:px-2.5">
        {STEPS.map((step, idx) => {
          const isCurrent = visibleActiveIdx === idx;
          return (
            <button
              key={step.num}
              type="button"
              onClick={() => setActiveIdx(idx)}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              aria-pressed={isCurrent}
              className={`relative flex-1 min-w-0 min-h-[380px] sm:min-h-[460px] lg:h-[580px] rounded-[12px] p-7 text-left overflow-hidden cursor-pointer flex flex-col justify-end transition-colors duration-500 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                isCurrent ? "bg-[#ff5a1f]" : "bg-[#1a1a1d] hover:bg-[#222226]"
              }`}
            >
              {/* Oversized Thin Numeral — slides across edges just like phitany.com */}
              <span
                aria-hidden="true"
                className="font-display absolute top-6 sm:top-8 whitespace-nowrap pointer-events-none select-none font-normal text-[130px] sm:text-[155px] xl:text-[184px] leading-[0.8] text-white transition-[left] duration-500 ease-out"
                style={{
                  left: isCurrent ? "calc(100% - 0.28em)" : "-0.28em",
                }}
              >
                {step.num}
              </span>

              {/* Centered Editorial Line Illustration */}
              <div
                aria-hidden="true"
                className={`absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180px] sm:w-[210px] h-[160px] sm:h-[190px] pointer-events-none transition-all duration-500 ease-out ${
                  isCurrent ? "opacity-100 scale-100" : "opacity-0 scale-90"
                }`}
              >
                <StepIllustration stepNum={step.num} />
              </div>

              {/* Centered Title & Expandable Description */}
              <div className="relative z-10 text-center text-white">
                <span className="block text-lg sm:text-xl xl:text-2xl font-medium tracking-tight">
                  {step.title}
                </span>
                <p
                  className={`mx-auto max-w-[230px] text-xs sm:text-sm leading-relaxed text-white/90 overflow-hidden transition-all duration-500 ease-out ${
                    isCurrent
                      ? "max-h-28 opacity-100 mt-3.5 translate-y-0"
                      : "max-h-0 opacity-0 mt-0 translate-y-2"
                  }`}
                >
                  {step.desc}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default AgencyWalkthrough;
