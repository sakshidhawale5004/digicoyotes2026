import { Link } from "react-router-dom";
import { CaseStudy } from "@/data/caseStudies";
import { useLocale } from "@/lib/locale";

interface CaseStudyCardProps {
  study: CaseStudy;
  featuredWide?: boolean;
  showHoverCta?: boolean;
}

const CaseStudyCard = ({
  study,
  featuredWide = false,
  showHoverCta = true,
}: CaseStudyCardProps) => {
  const { l } = useLocale();
  const detailPath = l(`/case-studies/${study.slug}`);

  return (
    <article className="group/work-card relative rounded-[10px] bg-[#1F1E1E] overflow-hidden flex flex-col">
      {/* Dark Header Bar with Hover Glare Sweep */}
      <div className="relative flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 sm:gap-3 px-6 sm:px-8 py-4 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-[30deg] bg-white/[0.08] -translate-x-full group-hover/work-card:translate-x-[280%] transition-transform duration-700 ease-out"
        />

        <Link to={detailPath} className="min-w-0">
          <h3 className="font-display font-bold text-base sm:text-[18px] leading-[1.15] text-white truncate group-hover/work-card:text-[#FC6D3A] transition-colors">
            {study.client}
          </h3>
        </Link>

        <div className="flex flex-wrap items-center justify-end gap-[5px] shrink-0">
          {study.services.slice(0, 2).map((srv) => (
            <span
              key={srv}
              className="rounded-[2px] border border-[#FC6D3A]/75 text-white text-[11px] sm:text-[12px] font-semibold px-2.5 py-1 whitespace-nowrap"
            >
              {srv}
            </span>
          ))}
        </div>
      </div>

      {/* Cover Image Frame */}
      <div
        className={`relative w-full overflow-hidden bg-black ${
          featuredWide ? "aspect-[4/3] md:aspect-[16/7]" : "aspect-[4/3]"
        }`}
      >
        <img
          src={study.coverImage}
          alt={study.coverAlt}
          loading="lazy"
          className="w-full h-full object-cover group-hover/work-card:scale-105 transition-transform duration-700 ease-out"
        />

        {/* Overlay: persistent subtle bottom bar on mobile; crisp centered hover reveal on md+ */}
        {showHoverCta ? (
          <div className="absolute inset-0 flex flex-col justify-end md:justify-center items-start p-5 sm:p-8 bg-gradient-to-t from-black/80 via-black/30 to-transparent md:bg-black/55 md:from-transparent md:via-transparent md:to-transparent opacity-100 md:opacity-0 md:group-hover/work-card:opacity-100 transition-opacity duration-500">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-[2px] bg-[#FC6D3A] text-white text-xs font-bold mb-3" dir="ltr">
              {study.headlineMetric} · {study.industry}
            </span>
            <p className="text-white/90 text-xs sm:text-[15px] leading-[1.45] max-w-[85%] mb-4 md:mb-6 line-clamp-2 md:line-clamp-3">
              {study.summary}
            </p>
            <Link
              to={detailPath}
              className="inline-flex items-center justify-center px-6 sm:px-8 py-2.5 sm:py-3.5 rounded-[3px] bg-white hover:bg-[#FC6D3A] text-black hover:text-white font-bold text-xs sm:text-sm transition-colors"
            >
              View Project
            </Link>
          </div>
        ) : (
          <Link to={detailPath} aria-label={`View ${study.client} case study`} className="absolute inset-0" />
        )}
      </div>
    </article>
  );
};

export default CaseStudyCard;
