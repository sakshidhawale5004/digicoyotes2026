import { useState } from "react";
import { Link } from "react-router-dom";
import { useLocale } from "@/lib/locale";

interface ApproachCardSpec {
  id: string;
  title: string;
  desc: string;
  variant: "peach" | "orange";
  baseRotate: number;
  baseY: number;
}

const APPROACH_CARDS: ApproachCardSpec[] = [
  {
    id: "discover",
    title: "Discover",
    desc: "The best brands improve, not settle. We review, plan, and refine your digital funnel—turning data into smarter strategy.",
    variant: "peach",
    baseRotate: -7.5,
    baseY: 16,
  },
  {
    id: "create",
    title: "Create",
    desc: "With clear direction, we create data-driven strategies and engaging content, builds, and campaigns engineered for demand.",
    variant: "orange",
    baseRotate: -2.5,
    baseY: 4,
  },
  {
    id: "grow",
    title: "Grow",
    desc: "We launch projects cleanly and adjust in real time to improve conversion—expanding qualified inquiries and market reach.",
    variant: "peach",
    baseRotate: 2.5,
    baseY: 4,
  },
  {
    id: "optimise",
    title: "Optimise",
    desc: "Great performance is just the beginning. We analyse every metric, uncover new opportunities, and tune campaigns for growth.",
    variant: "orange",
    baseRotate: 7.5,
    baseY: 16,
  },
];

const ApproachIcon = ({ id }: { id: string }) => {
  switch (id) {
    case "discover":
      return (
        <svg viewBox="0 0 80 80" fill="none" className="w-16 h-16 lg:w-20 lg:h-20">
          <rect
            x="16"
            y="18"
            width="20"
            height="20"
            rx="4"
            stroke="currentColor"
            strokeWidth="2.8"
          />
          <rect
            x="44"
            y="16"
            width="20"
            height="20"
            rx="4"
            stroke="currentColor"
            strokeWidth="2.8"
          />
          <rect
            x="16"
            y="44"
            width="20"
            height="20"
            rx="4"
            stroke="currentColor"
            strokeWidth="2.8"
          />
          <rect
            x="40"
            y="42"
            width="20"
            height="20"
            rx="4"
            stroke="currentColor"
            strokeWidth="2.8"
          />
        </svg>
      );
    case "create":
      return (
        <svg viewBox="0 0 80 80" fill="none" className="w-16 h-16 lg:w-20 lg:h-20">
          <path
            d="M52 16 L64 28 L30 62 L16 64 L18 50 Z"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="44"
            y1="24"
            x2="56"
            y2="36"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case "grow":
      return (
        <svg viewBox="0 0 80 80" fill="none" className="w-16 h-16 lg:w-20 lg:h-20">
          <rect
            x="16"
            y="18"
            width="44"
            height="44"
            rx="8"
            stroke="currentColor"
            strokeWidth="2.8"
          />
          <path
            d="M28 40 L38 50 L62 24"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "optimise":
    default:
      return (
        <svg viewBox="0 0 80 80" fill="none" className="w-16 h-16 lg:w-20 lg:h-20">
          <path
            d="M16 44 L30 34 L42 40 L62 22"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line x1="20" y1="60" x2="20" y2="54" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="34" y1="60" x2="34" y2="48" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="48" y1="60" x2="48" y2="52" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="60" y1="60" x2="60" y2="40" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
  }
};

const ApproachSection = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const { l } = useLocale();

  return (
    <section className="pt-16 pb-24 md:pb-32 bg-[#FAF5F2]/90 overflow-x-clip border-t border-border/60">
      <div className="container mx-auto px-6 text-center">
        <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-[64px] leading-[1.08] tracking-tight text-[#FC6D3A]">
          The Digital Coyotes Approach
        </h2>
        <p className="mt-5 max-w-2xl mx-auto text-sm sm:text-base md:text-[17px] text-[#1F1E1E]/85 leading-relaxed">
          Our approach is how we turn vision into measurable growth. It’s a proven process that blends insight, creativity, and continuous optimisation, ensuring every move we make is intentional, impactful, and built for long-term success.
        </p>

        <div className="mt-7 mb-12 md:mb-16">
          <Link
            to={l("/about")}
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-[3px] bg-[#1F1E1E] hover:bg-[#FC6D3A] text-white font-bold text-sm transition-colors"
          >
            Learn About Us
          </Link>
        </div>
      </div>

      {/* Desktop Tilted Overlapping Card Fan (3rd ss) */}
      <div className="hidden md:flex items-center justify-center px-6 pt-4 pb-10">
        <div className="flex items-center justify-center">
          {APPROACH_CARDS.map((card, idx) => {
            const isHovered = hoveredIdx === idx;
            const isPeach = card.variant === "peach";

            let translateX = 0;
            let rotate = card.baseRotate;
            let translateY = card.baseY;
            let scale = 1;
            let zIndex = 10 + idx;

            if (hoveredIdx !== null) {
              if (isHovered) {
                translateY = -22;
                rotate = 0;
                scale = 1.05;
                zIndex = 50;
              } else if (idx < hoveredIdx) {
                translateX = -46;
                rotate = card.baseRotate - 3.5;
              } else {
                translateX = 46;
                rotate = card.baseRotate + 3.5;
              }
            }

            return (
              <div
                key={card.id}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`relative w-[245px] lg:w-[295px] xl:w-[320px] h-[360px] lg:h-[420px] rounded-[6px] p-7 lg:p-8 flex flex-col justify-between cursor-default transition-all duration-500 ease-out ${
                  idx > 0 ? "-ml-6 lg:-ml-8" : ""
                } ${
                  isPeach
                    ? "bg-[#FCECE5] text-[#1F1E1E] shadow-[0_14px_34px_-16px_rgba(0,0,0,0.16)]"
                    : "bg-[#FC6D3A] text-white shadow-[0_18px_38px_-14px_rgba(252,109,58,0.45)]"
                } ${isHovered ? "shadow-2xl" : ""}`}
                style={{
                  zIndex,
                  transform: `translate(${translateX}px, ${translateY}px) rotate(${rotate}deg) scale(${scale})`,
                  transitionTimingFunction: "cubic-bezier(0.25, 1, 0.5, 1)",
                }}
              >
                <h3
                  className={`font-display text-2xl font-bold ${
                    isPeach ? "text-[#FC6D3A]" : "text-white"
                  }`}
                >
                  {card.title}
                </h3>

                <div
                  className={`flex items-center justify-center my-auto ${
                    isPeach ? "text-[#FC6D3A]" : "text-white"
                  }`}
                >
                  <ApproachIcon id={card.id} />
                </div>

                <p
                  className={`text-[13px] lg:text-sm leading-relaxed ${
                    isPeach ? "text-[#1F1E1E]/80" : "text-white/95"
                  }`}
                >
                  {card.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile Upright Horizontal Snap Track */}
      <div className="flex md:hidden gap-4 overflow-x-auto px-6 pb-4 snap-x snap-mandatory no-scrollbar">
        {APPROACH_CARDS.map((card) => {
          const isPeach = card.variant === "peach";
          return (
            <div
              key={`mob-${card.id}`}
              className={`w-[76vw] max-w-[300px] shrink-0 snap-center h-[350px] rounded-[6px] p-7 flex flex-col justify-between ${
                isPeach
                  ? "bg-[#FCECE5] text-[#1F1E1E] border border-[#FC6D3A]/15"
                  : "bg-[#FC6D3A] text-white"
              }`}
            >
              <h3
                className={`font-display text-2xl font-bold ${
                  isPeach ? "text-[#FC6D3A]" : "text-white"
                }`}
              >
                {card.title}
              </h3>
              <div
                className={`flex items-center justify-center my-auto ${
                  isPeach ? "text-[#FC6D3A]" : "text-white"
                }`}
              >
                <ApproachIcon id={card.id} />
              </div>
              <p
                className={`text-sm leading-relaxed ${
                  isPeach ? "text-[#1F1E1E]/85" : "text-white/95"
                }`}
              >
                {card.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ApproachSection;
