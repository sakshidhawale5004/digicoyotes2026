import Layout from "@/components/Layout";
import HeroSlider from "@/components/HeroSlider";
import { SeoHead, buildBreadcrumbSchema, buildOrganizationSchema } from "@/lib/seo";
import { Link } from "react-router-dom";
import { Users, Target, Award, Heart, Globe, Code, Palette, Megaphone, Camera, ShoppingCart, Linkedin } from "lucide-react";
import surajPhoto from "@/assets/suraj-bakale.png";
import teamFreya from "@/assets/team-freya.png";
import teamDarshani from "@/assets/team-darshani.png";
import teamOmkar from "@/assets/team-omkar.png";
import teamAshutosh from "@/assets/team-ashutosh.png";
import teamAaditya from "@/assets/team-aaditya.png";
import teamAtul from "@/assets/team-atul.png";
import { SITE } from "@/data/site";

const values = [
  { title: "Innovation", desc: "We apply modern search, AI search, and conversion engineering to keep your brand ahead.", icon: Target },
  { title: "Integrity", desc: "Clear deliverables, verified tracking, and honest reporting guide every client relationship.", icon: Award },
  { title: "Collaboration", desc: "Direct access to strategists, designers, and developers as an extension of your team.", icon: Users },
  { title: "Measurable Growth", desc: "Every website and ad campaign is built around pipeline, bookings, and return on spend.", icon: Heart },
];

const milestones = [
  { year: "2021", title: "Agency Founded in Mumbai", desc: "Suraj Bakale established Digital Coyotes in Mumbai backed by prior experience since 2018." },
  { year: "2022", title: "10+ International Brands", desc: "Expanded delivery to brands across the UAE, UK, and US across D2C and B2B categories." },
  { year: "2023", title: "5+ Agency Partners", desc: "Built white-label web, SEO, and paid-media partnerships with associate agencies." },
  { year: "2024–26", title: "400+ Projects Delivered", desc: "Crossed 400+ digital projects, 60+ brand identities, and 50+ managed social accounts." },
];

const expertise = [
  { title: "Web Design & Development", desc: "Fast, responsive builds across React, Next.js, WordPress, Shopify, and PHP.", icon: Code },
  { title: "Brand Identity Design", desc: "Logos, typography systems, guidelines, and visual collateral built for trust.", icon: Palette },
  { title: "SEO, AEO & Paid Ads", desc: "Technical SEO, AI search readiness, Meta Ads, and Google Search performance.", icon: Megaphone },
  { title: "Content Production", desc: "Reels, short-form video editing, photography, and motion graphics.", icon: Camera },
  { title: "E-Commerce & Marketplaces", desc: "Shopify, WooCommerce, and Amazon listing & advertising optimization.", icon: ShoppingCart },
  { title: "Social Media & Creators", desc: "Monthly editorial calendars, LinkedIn B2B authority, and creator collaborations.", icon: Globe },
];

const stats = [
  { value: SITE.stats.projectsCount, label: SITE.stats.projectsLabel },
  { value: SITE.stats.brandDesigns, label: "Brand Identities" },
  { value: SITE.stats.socialAccounts, label: "Social Accounts Managed" },
  { value: SITE.stats.clientsCount, label: SITE.stats.clientsLabel },
  { value: SITE.stats.internationalCount, label: SITE.stats.internationalLabel },
  { value: SITE.stats.experienceYears, label: "Years Industry Expertise" },
];

const teamMembers = [
  { name: "Suraj Bakale", role: "Founder & CEO", photo: surajPhoto },
  { name: "Freya Hariya", role: "Manager / Digital Marketer", photo: teamFreya },
  { name: "Darshani Raut", role: "Senior Designer", photo: teamDarshani },
  { name: "Omkar Kabul", role: "Designer", photo: teamOmkar },
  { name: "Ashutosh Kale", role: "Web Developer", photo: teamAshutosh },
  { name: "Aaditya Dhondkar", role: "Web Developer", photo: teamAaditya },
  { name: "Atul G", role: "Search Engine Expert", photo: teamAtul },
];

const AboutPage = () => {
  return (
    <Layout>
      <SeoHead
        title="About Digital Coyotes | Mumbai Team, Founder & Story"
        description="Meet founder Suraj Bakale and the Mumbai team behind Digital Coyotes. Agency founded in 2021 with 8+ years of industry expertise and 400+ projects delivered."
        path="/about"
        schemas={[
          buildOrganizationSchema(),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About Us", path: "/about" },
          ]),
        ]}
      />

      <HeroSlider
        label="ABOUT DIGITAL COYOTES"
        title="A Mumbai digital team built for"
        highlight="measurable growth"
        description="Founded in Mumbai in 2021 with 8+ years of founder experience (since 2018), Digital Coyotes partners with 28+ brands across India, UAE, UK, and US."
        ctaText="Book a Strategy Call"
        ctaLink="/contact"
        secondaryCtaText="See Case Studies"
        secondaryCtaLink="/case-studies"
        visual={
          <div className="rounded-3xl border border-border bg-white shadow-xl p-6 space-y-5">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-2xl overflow-hidden bg-[#f8f7f5] border border-border shrink-0">
                <img
                  src={surajPhoto}
                  alt="Suraj Bakale — Founder & CEO of Digital Coyotes"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  Malad East, Mumbai
                </p>
                <p className="font-display font-bold text-lg text-foreground mt-0.5">
                  {SITE.founder.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {SITE.founder.role} · Experience since {SITE.founder.experienceSince}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border text-center">
              <div className="p-3 rounded-xl bg-[#f8f7f5]">
                <p className="font-display font-bold text-lg text-foreground">{SITE.stats.projectsCount}</p>
                <p className="text-[11px] text-muted-foreground">Builds Shipped</p>
              </div>
              <div className="p-3 rounded-xl bg-[#f8f7f5]">
                <p className="font-display font-bold text-lg text-foreground">{SITE.stats.clientsCount}</p>
                <p className="text-[11px] text-muted-foreground">Brand Partners</p>
              </div>
              <div className="p-3 rounded-xl bg-[#f8f7f5]">
                <p className="font-display font-bold text-lg text-foreground">7</p>
                <p className="text-[11px] text-muted-foreground">Core Specialists</p>
              </div>
            </div>
          </div>
        }
      />

      {/* Stats Bar */}
      <section className="py-12 bg-[#0a0a0a] text-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-display text-3xl md:text-4xl font-bold text-gradient-orange mb-1">{s.value}</p>
                <p className="text-white/70 text-xs sm:text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
          <div>
            <p className="section-label mb-4">OUR STORY</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
              Senior execution without <span className="text-gradient-orange">agency bloat</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Digital Coyotes was founded in {SITE.stats.foundedYear} in Malad East, Mumbai by {SITE.founder.name}, building on {SITE.stats.experienceYears} years of hands-on digital marketing and web engineering experience since {SITE.founder.experienceSince}.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We have partnered with {SITE.stats.clientsCount} brands—including {SITE.stats.internationalCount} international businesses—and {SITE.stats.agencyPartners} associate agencies across India, delivering {SITE.stats.projectsCount} websites, brand systems, and performance campaigns.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Instead of locking clients into vague retainers, we pair fast websites, technical SEO/AEO, and disciplined Meta and Google Ads with transparent weekly reporting.
            </p>
          </div>
          <div className="space-y-6">
            <div className="rounded-3xl overflow-hidden border border-border shadow-sm aspect-[16/10] bg-muted">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80&auto=format&fit=crop"
                alt="Digital Coyotes strategists, designers, and engineers collaborating in studio"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-gradient-orange rounded-3xl p-10 text-white">
              <h3 className="font-display text-2xl font-bold mb-4">Our Operating Promise</h3>
              <p className="leading-relaxed opacity-95 mb-6">
                Every project ships with verified analytics tracking, mobile-first QA, and direct access to the specialists doing the work.
              </p>
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="bg-white/15 rounded-xl p-4 text-center">
                  <p className="font-display text-2xl font-bold">{SITE.stats.projectsCount}</p>
                  <p className="text-xs sm:text-sm opacity-90">Projects Delivered</p>
                </div>
                <div className="bg-white/15 rounded-xl p-4 text-center">
                  <p className="font-display text-2xl font-bold">{SITE.stats.brandDesigns}</p>
                  <p className="text-xs sm:text-sm opacity-90">Brand Identities</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="py-20 bg-[#0a0a0a] text-white">
        <div className="container mx-auto px-6">
          <p className="section-label mb-3">LEADERSHIP</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-12">
            Meet our <span className="text-gradient-orange">founder</span>
          </h2>
          <div className="flex flex-col md:flex-row items-center gap-10 max-w-4xl mx-auto">
            <div className="w-56 h-56 md:w-68 md:h-68 rounded-2xl overflow-hidden shrink-0 border-2 border-primary/40 shadow-2xl">
              <img src={surajPhoto} alt="Suraj Bakale - Founder and CEO of Digital Coyotes" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h3 className="font-display text-2xl font-bold">{SITE.founder.name}</h3>
                <a
                  href={SITE.founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-white/10 hover:bg-primary transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" /> LinkedIn
                </a>
              </div>
              <p className="text-primary font-semibold mb-4">{SITE.founder.role}</p>
              <p className="text-white/75 leading-relaxed mb-4">
                With {SITE.stats.experienceYears} years of industry experience across SEO, paid acquisition, and web strategy since {SITE.founder.experienceSince}, Suraj launched Digital Coyotes in 2021 to give Indian and international businesses transparent, ROI-led digital execution.
              </p>
              <p className="text-white/75 leading-relaxed">
                He oversees client strategy, white-label agency partnerships, and international delivery across Mumbai, UAE, UK, and US accounts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <p className="section-label mb-3">THE TEAM</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Specialists behind <span className="text-gradient-orange">every deliverable</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mb-12">
            Designers, developers, paid media strategists, and SEO specialists working together from our Mumbai studio.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6">
            {teamMembers.map((m) => (
              <div key={m.name} className="text-center group">
                <div className="w-24 h-24 md:w-28 md:h-28 rounded-full mx-auto mb-3 overflow-hidden shadow-md border-2 border-primary/20 bg-[#f8f7f5]">
                  <img src={m.photo} alt={`${m.name} — ${m.role}`} className="w-full h-full object-cover" loading="lazy" width={112} height={112} />
                </div>
                <h3 className="font-display font-semibold text-sm text-foreground">{m.name}</h3>
                <p className="text-muted-foreground text-xs mt-1">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="py-20 bg-[#f8f7f5] border-y border-border">
        <div className="container mx-auto px-6">
          <p className="section-label mb-3">CAPABILITIES</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-12">Core <span className="text-gradient-orange">disciplines</span></h2>
          <div className="grid md:grid-cols-3 gap-6">
            {expertise.map((e) => (
              <div key={e.title} className="p-7 rounded-2xl border border-border bg-white">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                  <e.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">{e.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{e.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values & Milestones */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <p className="section-label mb-3">VALUES</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-10">How we <span className="text-gradient-orange">work</span></h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {values.map((v) => (
              <div key={v.title} className="p-6 rounded-2xl border border-border bg-[#f8f7f5]/50">
                <v.icon className="w-6 h-6 text-primary mb-4" />
                <h3 className="font-display font-semibold text-lg mb-2">{v.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>

          <p className="section-label mb-3">MILESTONES</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-10">Our <span className="text-gradient-orange">journey</span></h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((m) => (
              <div key={m.year} className="p-6 rounded-2xl border border-border bg-white">
                <span className="font-display text-3xl font-extrabold text-primary">{m.year}</span>
                <h3 className="font-display font-semibold text-lg mt-2 mb-2">{m.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AboutPage;
