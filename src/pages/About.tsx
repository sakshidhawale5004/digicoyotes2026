import { FormEvent, MouseEvent, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, PenLine, Send } from "lucide-react";
import Layout from "@/components/Layout";
import ClientsMarqueeSection from "@/components/ClientsMarqueeSection";
import { SeoHead, buildBreadcrumbSchema, buildOrganizationSchema } from "@/lib/seo";
import { CLIENTS, SITE } from "@/data/site";
import { INSIGHT_ARTICLES } from "@/data/insights";
import { useLocale } from "@/lib/locale";

interface TimelineMilestone {
  year: string;
  heading: string;
  items: [string, string, string];
}

const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: "2018",
    heading: "Foundations",
    items: [
      "Suraj Bakale began hands-on SEO & web execution",
      "First B2B & service sector growth mandates",
      "Core conversion engineering systems shaped",
    ],
  },
  {
    year: "2021",
    heading: "The Beginning",
    items: [
      "Digital Coyotes incorporated in Malad East, Mumbai",
      "Dedicated design, dev & paid media studio",
      "Structured zero-fluff growth framework launched",
    ],
  },
  {
    year: "2022",
    heading: "Scaling Up",
    items: [
      "Expanded delivery to UAE, UK & US brands",
      "Scaled high-intent Google Search & Meta funnels",
      "Established dedicated e-commerce & CRO workflows",
    ],
  },
  {
    year: "2023",
    heading: "New Horizons",
    items: [
      "Onboarded 5+ white-label associate agencies",
      "60+ brand identity & packaging kits delivered",
      "In-house Reels & short-form studio production pod",
    ],
  },
  {
    year: "2024",
    heading: "AI Readiness",
    items: [
      "Rolled out AEO & GEO AI-search readiness systems",
      "Sub-2s Core Web Vitals web architecture standard",
      "50+ active brand social accounts managed monthly",
    ],
  },
  {
    year: "2026",
    heading: "Building Momentum",
    items: [
      "Crossed 400+ projects completed worldwide",
      "28+ long-term partner brands across categories",
      "Full-funnel SEO, web & performance execution",
    ],
  },
];

interface StatCounterSpec {
  target: number;
  suffix: string;
  label: string;
}

const ABOUT_STATS: StatCounterSpec[] = [
  { target: 8, suffix: "+", label: "Years of Experience" },
  { target: 400, suffix: "+", label: "Projects Completed" },
  { target: 28, suffix: "+", label: "Brand Partners" },
  { target: 50, suffix: "+", label: "Social Accounts Managed" },
];

const DATA_BAR_HEIGHTS = ["38%", "62%", "48%", "86%", "72%", "100%", "58%", "78%"];

const AboutPage = () => {
  const { l } = useLocale();
  const [heroScrollRatio, setHeroScrollRatio] = useState(0);
  const [statsStarted, setStatsStarted] = useState(false);
  const [counts, setCounts] = useState<number[]>(ABOUT_STATS.map((s) => s.target));
  const statsRef = useRef<HTMLDivElement>(null);

  const timelineRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0 });
  const [isDraggingTimeline, setIsDraggingTimeline] = useState(false);

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const vh = Math.max(1, window.innerHeight * 0.72);
      setHeroScrollRatio(Math.min(1, Math.max(0, window.scrollY / vh)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const el = statsRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting) && !statsStarted) {
          setStatsStarted(true);
          const duration = 1100;
          const startTime = performance.now();
          const tick = (now: number) => {
            const t = Math.min(1, (now - startTime) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            setCounts(ABOUT_STATS.map((item) => Math.max(1, Math.round(item.target * eased))));
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [statsStarted]);

  const handleTimelineDown = (e: MouseEvent<HTMLDivElement>) => {
    const el = timelineRef.current;
    if (!el) return;
    dragState.current = {
      active: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
    };
    setIsDraggingTimeline(true);
  };

  const handleTimelineMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = timelineRef.current;
    if (!el || !dragState.current.active) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    el.scrollLeft = dragState.current.scrollLeft - (x - dragState.current.startX) * 1.3;
  };

  const stopTimelineDrag = () => {
    dragState.current.active = false;
    setIsDraggingTimeline(false);
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Layout noMainTopPadding>
      <SeoHead
        title="About Our Company | Digital Coyotes"
        description="Meet founder Suraj Bakale and the Mumbai team behind Digital Coyotes. Founded in 2021 with 8+ years of industry expertise and 400+ projects delivered globally."
        path="/about"
        schemas={[
          buildOrganizationSchema(),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About Us", path: "/about" },
          ]),
        ]}
      />

      {/* Section 0: Fixed Full-Bleed Parallax Hero (replica of phitany.com/about) */}
      <div
        aria-hidden={heroScrollRatio > 0.96}
        className="fixed inset-x-0 top-0 h-[100vh] z-0 bg-black overflow-hidden pointer-events-none"
        style={{
          opacity: heroScrollRatio > 0.96 ? 0 : 1,
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1607743386760-88ac62b89b8a?w=1800&q=80&auto=format&fit=crop"
          alt="Digital Coyotes engineering and digital strategy studio"
          loading="eager"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(rgba(0,0,0,0.14), rgba(0,0,0,0.34) 42%, rgba(0,0,0,0.85) 82%, #000)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-[28vh] px-6 sm:px-14 lg:px-44"
          style={{
            transform: `translateY(${-heroScrollRatio * 72}px)`,
            opacity: Math.max(0, 1 - heroScrollRatio * 1.45),
          }}
        >
          <h1 className="font-display font-normal text-[48px] sm:text-[74px] lg:text-[104px] leading-none tracking-[-0.02em] text-white">
            About Digital Coyotes
          </h1>
        </div>
      </div>

      {/* Hero Spacer reserving initial viewport window */}
      <div className="relative h-[74vh] min-h-[480px] pointer-events-none" />

      {/* Sliding Rounded Content Sheet overlapping the Fixed Hero */}
      <div
        className="relative z-10 w-full"
        style={{
          background: "linear-gradient(to bottom, transparent 0px, transparent 32px, #f5f5f5 32px)",
        }}
      >
      <div className="w-[calc(100%-24px)] sm:w-[calc(100%-56px)] mx-auto rounded-t-[28px] bg-[#f5f5f5] text-black overflow-x-clip">
        {/* Section 1: Story & 4 Animated Counters */}
        <section className="px-6 sm:px-12 lg:px-36 pt-12 md:pt-14 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-stretch">
            <div className="flex flex-col justify-between gap-12 lg:gap-20">
              <p className="text-xl sm:text-2xl font-normal leading-[1.35] text-black max-w-[390px]">
                From startups to enterprises, we power growth with strategy-first thinking.
              </p>
              <div>
                <h2 className="font-display text-4xl sm:text-[46px] font-medium leading-[1.15] text-black mb-5">
                  Story
                </h2>
                <p className="text-sm sm:text-base text-black/70 leading-[1.7] mb-4">
                  Founded in {SITE.stats.foundedYear} in Malad East, Mumbai by {SITE.founder.name}—building on{" "}
                  {SITE.stats.experienceYears} years of hands-on execution since {SITE.founder.experienceSince}—Digital Coyotes is a technology and digital growth company built on strategic clarity and precision.
                </p>
                <p className="text-sm sm:text-base text-black/70 leading-[1.7]">
                  Over the years, we have partnered with businesses across India, the UAE, UK, and US to design scalable digital ecosystems—integrating conversion websites, brand systems, search architecture, and performance media into unified growth frameworks.
                </p>
              </div>
            </div>

            {/* Warm Burnt-Orange Data Visual Card with Translucent Indicator Bars */}
            <div className="aspect-[736/568] rounded-[14px] overflow-hidden bg-[#2b0f04] relative shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80&auto=format&fit=crop"
                alt="Performance data analytics interface"
                loading="lazy"
                className="w-full h-full object-cover opacity-55 mix-blend-luminosity"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,90,31,0.58),rgba(48,16,4,0.92))]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-8 bottom-0 top-12 flex items-end justify-between gap-3 pointer-events-none"
              >
                {DATA_BAR_HEIGHTS.map((height, idx) => (
                  <span
                    key={idx}
                    className="flex-1 rounded-t-sm bg-white/45 transition-all duration-700"
                    style={{ height }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* 4-Column Stat Counters */}
          <div
            ref={statsRef}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-14 mt-14 pt-2"
          >
            {ABOUT_STATS.map((stat, idx) => (
              <div key={stat.label}>
                <p className="font-display text-4xl sm:text-5xl md:text-[54px] font-normal tracking-tight text-black leading-none" dir="ltr">
                  {counts[idx]}
                  {stat.suffix}
                </p>
                <p className="text-xs sm:text-sm text-black/60 mt-2.5 font-normal">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 2: Mission & "Made in Mumbai / To Worldwide" */}
        <section className="px-6 sm:px-12 lg:px-36 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-24">
            <div className="flex flex-col gap-10">
              <div className="aspect-[345/255] rounded-[14px] overflow-hidden bg-[#e4e4e4]">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80&auto=format&fit=crop"
                  alt="Digital Coyotes strategists and engineers in our Mumbai workspace"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex items-center gap-7 sm:gap-9">
                <div className="w-[124px] h-[124px] sm:w-[132px] sm:h-[132px] rounded-[14px] overflow-hidden shrink-0 bg-[#e4e4e4]">
                  <img
                    src="https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=600&q=80&auto=format&fit=crop"
                    alt="Mumbai, India — Digital Coyotes Studio Hub"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-black leading-none">
                  <span className="block text-sm font-medium text-black/75">Made in</span>
                  <span className="block font-festive text-[44px] sm:text-[52px] leading-[0.95] text-black py-1">
                    Mumbai
                  </span>
                  <span className="block text-sm font-medium text-black/75">To Worldwide</span>
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-display text-2xl sm:text-3xl md:text-[34px] font-normal leading-[1.32] text-black max-w-[360px]">
                From strategy to execution, we drive growth for businesses of every size.
              </h2>
              <p className="mt-5 text-sm sm:text-base text-black/55 max-w-[290px] leading-relaxed">
                To create intelligent, performance-driven digital solutions that generate measurable business impact.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Path To Innovation Draggable Horizontal Timeline */}
        <section className="py-12 md:py-16 overflow-hidden">
          <div className="px-6 text-center mb-12 md:mb-16">
            <h2 className="font-display font-normal text-4xl sm:text-6xl md:text-[86px] leading-[1.05] tracking-tight text-black">
              Path To Innovation
            </h2>
            <p className="mt-3 text-base sm:text-lg text-black/50 font-normal">
              Our journey of {SITE.stats.experienceYears} years
            </p>
          </div>

          <div
            ref={timelineRef}
            onMouseDown={handleTimelineDown}
            onMouseMove={handleTimelineMove}
            onMouseUp={stopTimelineDrag}
            onMouseLeave={stopTimelineDrag}
            className={`w-full overflow-x-auto no-scrollbar select-none ${
              isDraggingTimeline ? "cursor-grabbing" : "cursor-grab"
            }`}
            dir="ltr"
          >
            <div className="flex gap-6 px-6 sm:px-14 lg:px-28 w-max pb-4">
              {TIMELINE_MILESTONES.map((step) => (
                <div
                  key={step.year}
                  className="w-[282px] sm:w-[308px] shrink-0 flex flex-col gap-[18px]"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex-1 border-t-[1.5px] border-dashed border-black/35" />
                    <span className="font-display text-lg font-bold text-black tracking-tight">
                      {step.year}
                    </span>
                    <span className="flex-1 border-t-[1.5px] border-dashed border-black/35" />
                  </div>

                  <div className="bg-white rounded-[16px] px-4 pt-6 pb-4 flex flex-col gap-[18px] h-full shadow-[0_4px_20px_-10px_rgba(0,0,0,0.06)]">
                    <h3 className="font-display text-[22px] font-bold text-black text-center">
                      {step.heading}
                    </h3>
                    <div className="bg-[#FFF1EA] rounded-[12px] p-6 flex flex-col gap-4 flex-1 justify-center text-center">
                      {step.items.map((line, i) => (
                        <div key={line} className="flex flex-col gap-4">
                          {i > 0 && (
                            <hr className="border-0 border-t border-dashed border-black/35" />
                          )}
                          <p className="text-sm leading-relaxed text-black/80">{line}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Clients Dark Botanical Marquee */}
        <ClientsMarqueeSection
          title="Clients"
          subtitle="Brands we associated with"
        />

        {/* Section 5: "The team" & "The idea" Alternating Split */}
        <section className="px-6 sm:px-12 lg:px-36 py-14 md:py-20">
          {/* Row 1: The team */}
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-16">
            <div className="max-w-[260px] mx-auto text-center lg:text-left">
              <h2 className="font-display text-2xl md:text-[26px] font-normal leading-[1.15] text-black mb-4">
                The team
              </h2>
              <p className="text-sm sm:text-base text-black/65 leading-relaxed">
                Digital Coyotes is a multidisciplinary team of strategists, engineers, designers, and digital growth experts led by {SITE.founder.name}.
              </p>
            </div>
            <div className="aspect-[736/452] rounded-[12px] overflow-hidden bg-black/5">
              <img
                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1200&q=80&auto=format&fit=crop"
                alt="The Digital Coyotes multidisciplinary team"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Row 2: The idea */}
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-16 mt-14 md:mt-24">
            <div className="order-2 lg:order-1 aspect-[736/452] rounded-[12px] overflow-hidden bg-black/5">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=80&auto=format&fit=crop"
                alt="Our strategic collaborative workspace"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="order-1 lg:order-2 max-w-[260px] mx-auto text-center lg:text-left">
              <h2 className="font-display text-2xl md:text-[26px] font-normal leading-[1.15] text-black mb-4">
                The idea
              </h2>
              <p className="text-sm sm:text-base text-black/65 leading-relaxed">
                We operate with clarity, structure, and accountability—ensuring every solution aligns with long-term business objectives.
              </p>
            </div>
          </div>
        </section>

        {/* Section 6: Insights Blog Cards */}
        <section className="px-6 sm:px-12 lg:px-36 py-12 md:py-16">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-display font-normal text-4xl sm:text-6xl md:text-[86px] leading-[1.05] tracking-tight text-black">
              Insights
            </h2>
            <p className="mt-3 text-base sm:text-lg text-black/50 font-normal">
              Explore ideas, strategies, and digital trends
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-9">
            {INSIGHT_ARTICLES.slice(0, 3).map((article) => (
              <Link
                key={article.slug}
                to={l(`/insights/${article.slug}`)}
                className="group block"
              >
                <div className="relative aspect-[438/305] rounded-[14px] overflow-hidden bg-black/5">
                  <img
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3.5 right-3.5 px-3.5 py-1.5 rounded-full bg-white text-[13px] font-medium text-[#111] shadow-[0_4px_14px_rgba(0,0,0,0.1)]">
                    {article.readTime}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-black/60 mt-4 mb-2">
                  <PenLine className="w-3.5 h-3.5" />
                  <span>{article.author}</span>
                </div>

                <h3 className="font-display text-base sm:text-[18px] font-normal leading-[1.55] text-[#111] group-hover:text-[#ff5a1f] transition-colors line-clamp-2">
                  {article.title}
                </h3>

                <div className="flex items-center justify-between text-xs text-black/45 mt-4 pt-3 border-t border-black/10">
                  <span>Posted on {article.dateDisplay}</span>
                  <span>{article.category}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Section 7: Final Pre-Footer "Get in touch" Rounded Dark Card */}
        <section className="px-6 sm:px-12 lg:px-36 pt-10 pb-16 md:pb-24">
          <div className="rounded-[28px] bg-[#0a0a0a] relative overflow-hidden p-7 sm:p-12 lg:p-14 min-h-[620px]">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_24%_18%,#1f1f1f_0%,#0c0c0c_54%,#050505_100%)]"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-stretch">
              {/* Left Info + Trusted Brand Marks */}
              <div className="flex flex-col justify-between">
                <div>
                  <h2 className="font-display font-normal text-4xl sm:text-6xl lg:text-[84px] leading-none tracking-tight text-white">
                    Get in touch
                  </h2>
                  <p className="text-white/65 text-base max-w-[400px] mt-5 leading-relaxed">
                    Have a project in mind? Reach out to us, and we’ll discuss the best possible way to move forward.
                  </p>
                </div>

                <div className="mt-12 lg:mt-auto pt-8">
                  <div className="flex flex-wrap items-center gap-4">
                    {CLIENTS.slice(0, 6).map((client) => (
                      <Link
                        key={client.name}
                        to={l("/clients")}
                        title={client.name}
                        className="h-12 px-4 rounded-xl bg-white/95 hover:bg-white flex items-center justify-center transition-colors"
                      >
                        <img
                          src={client.image}
                          alt={client.name}
                          loading="lazy"
                          className="max-h-7 max-w-[100px] w-auto object-contain"
                        />
                      </Link>
                    ))}
                  </div>
                  <p className="text-xs text-white/45 mt-5">
                    A few brands who’ve put their trust in us — we believe you could be next.
                  </p>
                </div>
              </div>

              {/* Right White Form Card */}
              <div className="bg-white rounded-[18px] p-7 sm:p-10 lg:p-12 text-black flex flex-col justify-center">
                {submitted ? (
                  <div className="text-center py-10 space-y-4">
                    <div className="w-12 h-12 rounded-full bg-[#FFF1EA] text-[#ff5a1f] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-2xl font-medium text-black">
                      Message Received
                    </h3>
                    <p className="text-sm text-black/60 max-w-xs mx-auto leading-relaxed">
                      Thank you, {formState.name || "partner"}. Our Mumbai strategy desk will reach out within 1 business day.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormState({ name: "", email: "", phone: "", message: "" });
                      }}
                      className="text-xs font-semibold text-[#ff5a1f] hover:underline"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-6">
                    <div>
                      <label className="sr-only" htmlFor="about-name">
                        Name
                      </label>
                      <input
                        id="about-name"
                        type="text"
                        required
                        placeholder="Name *"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full bg-transparent border-0 border-b border-black/20 focus:border-[#ff5a1f] focus:outline-none py-3 text-sm text-black placeholder:text-black/45 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="sr-only" htmlFor="about-email">
                        Email ID
                      </label>
                      <input
                        id="about-email"
                        type="email"
                        required
                        placeholder="Email ID *"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full bg-transparent border-0 border-b border-black/20 focus:border-[#ff5a1f] focus:outline-none py-3 text-sm text-black placeholder:text-black/45 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="sr-only" htmlFor="about-phone">
                        Phone Number
                      </label>
                      <input
                        id="about-phone"
                        type="tel"
                        required
                        placeholder="Phone Number *"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        className="w-full bg-transparent border-0 border-b border-black/20 focus:border-[#ff5a1f] focus:outline-none py-3 text-sm text-black placeholder:text-black/45 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="sr-only" htmlFor="about-message">
                        Your Message
                      </label>
                      <textarea
                        id="about-message"
                        rows={2}
                        placeholder="Your Message"
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        className="w-full bg-transparent border-0 border-b border-black/20 focus:border-[#ff5a1f] focus:outline-none py-3 text-sm text-black placeholder:text-black/45 transition-colors resize-none"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2.5 rounded-full bg-[#0a0a0a] hover:bg-[#ff5a1f] text-white px-7 py-3.5 text-sm font-semibold transition-colors cursor-pointer"
                      >
                        <span>Send To Us</span>
                        <Send className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-xs text-black/45">
                      By submitting, you agree to our{" "}
                      <Link to={l("/terms")} className="underline hover:text-black">
                        Terms
                      </Link>{" "}
                      and{" "}
                      <Link to={l("/privacy-policy")} className="underline hover:text-black">
                        Privacy Policy
                      </Link>
                      .
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
      </div>
    </Layout>
  );
};

export default AboutPage;
