import { forwardRef, ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useLocale } from "@/lib/locale";

interface HeroSliderProps {
  label: string;
  title: string;
  highlight?: string;
  rotatingWords?: string[];
  description: string;
  ctaText: string;
  ctaLink: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
  backgroundImage?: string;
  imageAlt?: string;
  visual?: ReactNode;
  dark?: boolean;
}

const HeroSlider = forwardRef<HTMLElement, HeroSliderProps>(
  (
    {
      label,
      title,
      highlight,
      rotatingWords,
      description,
      ctaText,
      ctaLink,
      secondaryCtaText = "See Case Studies",
      secondaryCtaLink = "/case-studies",
      backgroundImage,
      imageAlt = "Digital Coyotes agency showcase",
      visual,
      dark = false,
    },
    ref
  ) => {
    const { l } = useLocale();
    const resolvedHighlight = highlight ?? (rotatingWords && rotatingWords[0]) ?? "";
    const resolvedCtaLink = ctaLink.startsWith("#") ? ctaLink : l(ctaLink);
    const resolvedSecondaryLink = l(secondaryCtaLink);
    const hasSideVisual = Boolean(visual || backgroundImage);

    return (
      <section
        ref={ref}
        className={`relative overflow-hidden py-14 md:py-20 lg:py-24 ${
          dark
            ? "bg-[#0a0a0a]/85 text-white"
            : "bg-[#f8f7f5]/80 text-[#0a0a0a] bg-grid-pattern backdrop-blur-[2px]"
        }`}
      >
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className={hasSideVisual ? "lg:col-span-7" : "lg:col-span-9"}>
              <div className="inline-flex items-center gap-2 mb-5">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span
                  className={`text-xs font-semibold tracking-[0.2em] uppercase ${
                    dark ? "text-white/75" : "text-gray-700"
                  }`}
                >
                  {label}
                </span>
              </div>

              <h1
                className={`font-display font-bold leading-[1.1] tracking-tight text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] ${
                  dark ? "text-white" : "text-[#0a0a0a]"
                }`}
              >
                {title}{" "}
                {resolvedHighlight && (
                  <span className="text-gradient-orange">{resolvedHighlight}</span>
                )}
              </h1>

              <p
                className={`mt-6 text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed ${
                  dark ? "text-white/80" : "text-gray-700"
                }`}
              >
                {description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                {resolvedCtaLink.startsWith("#") ? (
                  <a
                    href={resolvedCtaLink}
                    className="inline-flex items-center gap-2 bg-primary text-white px-7 py-3.5 rounded-full font-semibold text-base hover:opacity-90 transition-opacity shadow-lg"
                  >
                    {ctaText} <ArrowRight className="w-4 h-4" />
                  </a>
                ) : (
                  <Link
                    to={resolvedCtaLink}
                    className="inline-flex items-center gap-2 bg-primary text-white px-7 py-3.5 rounded-full font-semibold text-base hover:opacity-90 transition-opacity shadow-lg"
                  >
                    {ctaText} <ArrowRight className="w-4 h-4" />
                  </Link>
                )}

                <Link
                  to={resolvedSecondaryLink}
                  className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 font-semibold text-base transition-colors ${
                    dark
                      ? "border-white/25 text-white hover:border-white/50"
                      : "border-gray-300 text-[#0a0a0a] bg-white hover:border-gray-500"
                  }`}
                >
                  {secondaryCtaText}
                </Link>
              </div>
            </div>

            {visual ? (
              <div className="lg:col-span-5">{visual}</div>
            ) : (
              backgroundImage && (
                <div className="lg:col-span-5">
                  <div className="relative rounded-3xl overflow-hidden border border-black/10 shadow-2xl bg-black/5 aspect-[4/3]">
                    <img
                      src={backgroundImage}
                      alt={imageAlt}
                      className="w-full h-full object-cover"
                      loading="eager"
                    />
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </section>
    );
  }
);

HeroSlider.displayName = "HeroSlider";
export default HeroSlider;
