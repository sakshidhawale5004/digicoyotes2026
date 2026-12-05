import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { CLIENTS } from "@/data/site";
import { useLocale } from "@/lib/locale";

interface ClientsMarqueeSectionProps {
  title?: string;
  subtitle?: string;
  compactTopStatBar?: boolean;
}

const ClientsMarqueeSection = ({
  title = "Clients",
  subtitle = "Trusted by growing brands across industries",
}: ClientsMarqueeSectionProps) => {
  const { l } = useLocale();

  const rowOne = CLIENTS.slice(0, 12);
  const rowTwo = CLIENTS.slice(11);
  const loopOne = [...rowOne, ...rowOne];
  const loopTwo = [...rowTwo, ...rowTwo];

  return (
    <section className="relative overflow-hidden py-20 md:py-28 min-h-[76vh] flex flex-col justify-center bg-[#120b08] text-white">
      {/* Dark warm botanical backdrop with subtle ember depth */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-[radial-gradient(120%_120%_at_28%_16%,#331b11_0%,#170f0b_48%,#0a0706_100%)]"
      >
        <img
          src="https://images.unsplash.com/photo-1517174780709-7ea39b5ce33e?w=1800&q=80&auto=format&fit=crop"
          alt=""
          loading="lazy"
          className="w-full h-full object-cover opacity-55 mix-blend-luminosity"
        />
      </div>
      <div aria-hidden="true" className="absolute inset-0 z-[1] bg-black/45" />

      {/* Section Header */}
      <div className="container mx-auto px-6 md:px-14 relative z-10 mb-12 md:mb-16 flex items-end justify-between gap-6">
        <div>
          <h2 className="font-display font-normal text-4xl sm:text-5xl md:text-7xl tracking-tight text-white">
            {title}
          </h2>
          <p className="text-white/60 text-sm sm:text-base mt-3 font-normal">{subtitle}</p>
        </div>
        <Link
          to={l("/clients")}
          aria-label="Explore all client brands"
          className="w-14 h-14 rounded-full border border-white/35 bg-transparent hover:bg-white/15 flex items-center justify-center text-white transition-colors shrink-0"
        >
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>

      {/* Dual Infinite Opposing Marquee Rows — Big Colored Logos */}
      <div className="relative z-10 flex flex-col gap-5" dir="ltr">
        <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_5%,#000_95%,transparent)]">
          <div className="flex gap-5 w-max animate-marquee-slow hover:[animation-play-state:paused]">
            {loopOne.map((client, idx) => (
              <div
                key={`r1-${client.name}-${idx}`}
                title={`${client.name} — ${client.category}`}
                className="bg-white rounded-[16px] w-[240px] sm:w-[272px] h-[128px] sm:h-[144px] p-4 sm:p-5 shrink-0 flex items-center justify-center shadow-sm"
              >
                <img
                  src={client.image}
                  alt={client.name}
                  loading="lazy"
                  className="max-h-[82px] sm:max-h-[92px] max-w-[210px] w-auto object-contain transition-transform duration-300 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_5%,#000_95%,transparent)]">
          <div className="flex gap-5 w-max animate-marquee-rev hover:[animation-play-state:paused]">
            {loopTwo.map((client, idx) => (
              <div
                key={`r2-${client.name}-${idx}`}
                title={`${client.name} — ${client.category}`}
                className="bg-white rounded-[16px] w-[240px] sm:w-[272px] h-[128px] sm:h-[144px] p-4 sm:p-5 shrink-0 flex items-center justify-center shadow-sm"
              >
                <img
                  src={client.image}
                  alt={client.name}
                  loading="lazy"
                  className="max-h-[82px] sm:max-h-[92px] max-w-[210px] w-auto object-contain transition-transform duration-300 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientsMarqueeSection;
