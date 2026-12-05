import Layout from "@/components/Layout";
import HeroSlider from "@/components/HeroSlider";
import { SeoHead, buildBreadcrumbSchema, buildOrganizationSchema } from "@/lib/seo";
import { Link } from "react-router-dom";
import { CLIENTS, SITE } from "@/data/site";
import { useState } from "react";
import { useLocale } from "@/lib/locale";

const categories = ["All", ...Array.from(new Set(CLIENTS.map((c) => c.category)))];

const ClientsPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const { l } = useLocale();

  const filtered =
    activeCategory === "All"
      ? CLIENTS
      : CLIENTS.filter((c) => c.category === activeCategory);

  return (
    <Layout>
      <SeoHead
        title="Our Clients & Sectors Served | Digital Coyotes"
        description="Explore 28+ brands across healthcare, real estate, fashion, logistics, food & beverage, and technology that partner with Digital Coyotes."
        path="/clients"
        schemas={[
          buildOrganizationSchema(),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Clients", path: "/clients" },
          ]),
        ]}
      />

      <HeroSlider
        label="OUR CLIENTS"
        title="Brands across India & abroad that"
        highlight="grow with us"
        description={`We have partnered with ${SITE.stats.clientsCount} brand partners—including ${SITE.stats.internationalCount} international brands—across healthcare, real estate, logistics, fashion, and D2C.`}
        ctaText="Become a Client"
        ctaLink="/contact"
        secondaryCtaText="Read Case Studies"
        secondaryCtaLink="/case-studies"
        visual={
          <div className="rounded-3xl border border-border bg-white shadow-xl p-5 space-y-4">
            <div className="rounded-2xl overflow-hidden border border-border aspect-[16/9] bg-muted">
              <img
                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1200&q=80&auto=format&fit=crop"
                alt="Cross-market growth strategy workshop with enterprise client leadership"
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-primary mb-3">
                Selected Partner Roster
              </p>
              <div className="grid grid-cols-3 gap-3">
              {CLIENTS.slice(0, 6).map((client) => (
                <div
                  key={client.name}
                  className="h-20 rounded-xl border border-border bg-[#f8f7f5]/60 p-3 flex items-center justify-center"
                >
                  <img
                    src={client.image}
                    alt={client.name}
                    className="max-h-10 max-w-full object-contain mix-blend-multiply"
                  />
                </div>
              ))}
              </div>
            </div>
          </div>
        }
      />

      {/* Consistent Stats */}
      <section className="py-12 bg-[#0a0a0a] text-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <p className="font-display text-3xl md:text-4xl font-bold text-gradient-orange">{SITE.stats.clientsCount}</p>
              <p className="text-white/70 text-sm">{SITE.stats.clientsLabel}</p>
            </div>
            <div className="text-center">
              <p className="font-display text-3xl md:text-4xl font-bold text-gradient-orange">{SITE.stats.internationalCount}</p>
              <p className="text-white/70 text-sm">{SITE.stats.internationalLabel}</p>
            </div>
            <div className="text-center">
              <p className="font-display text-3xl md:text-4xl font-bold text-gradient-orange">{categories.length - 1}+</p>
              <p className="text-white/70 text-sm">Industries Served</p>
            </div>
            <div className="text-center">
              <p className="font-display text-3xl md:text-4xl font-bold text-gradient-orange">{SITE.stats.projectsCount}</p>
              <p className="text-white/70 text-sm">{SITE.stats.projectsLabel}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Client Logos Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <p className="section-label mb-3">CLIENT ROSTER</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Brands that <span className="text-gradient-orange">trust us</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mb-8">
            Filter by sector or explore our detailed project breakdowns on the Case Studies page.
          </p>

          <div className="flex flex-wrap gap-2.5 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors ${
                  activeCategory === cat
                    ? "bg-primary text-white border-primary"
                    : "bg-[#f8f7f5] text-foreground/80 border-border hover:border-primary/40"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
            {filtered.map((client) => (
              <div
                key={client.name}
                className="group p-5 rounded-2xl border border-border bg-[#f8f7f5]/50 hover:bg-white hover:border-primary/40 hover:shadow-md transition-all flex flex-col items-center justify-center text-center"
              >
                <div className="w-full h-24 rounded-xl bg-white border border-border/60 flex items-center justify-center p-3 mb-3">
                  <img
                    src={client.image}
                    alt={`${client.name} logo`}
                    className="max-h-14 max-w-full object-contain grayscale group-hover:grayscale-0 transition-all mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <p className="font-display font-semibold text-sm text-foreground leading-tight">{client.name}</p>
                <span className="text-xs text-muted-foreground mt-1">{client.category}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#f8f7f5] border-t border-border text-center">
        <div className="container mx-auto px-6">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Want to see results in <span className="text-gradient-orange">your industry?</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Review our featured client outcomes or book a 20-minute strategy call with our Mumbai team.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to={l("/case-studies")}
              className="px-7 py-3.5 rounded-full bg-primary text-white font-semibold hover:opacity-90"
            >
              View Case Studies
            </Link>
            <Link
              to={l("/contact")}
              className="px-7 py-3.5 rounded-full border border-border bg-white font-semibold text-foreground hover:border-primary/50"
            >
              Book a Strategy Call
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ClientsPage;
