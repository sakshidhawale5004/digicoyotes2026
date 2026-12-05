import { useState, useRef, useEffect, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ChevronDown,
  Globe,
  Menu,
  X,
  Calendar,
  LayoutGrid,
  Search,
  MousePointerClick,
  Share2,
  Mail,
  Sparkles,
  Megaphone,
  Code,
  ShoppingBag,
  Palette,
} from "lucide-react";
import { CORE_SERVICES } from "@/data/services";
import { INDUSTRIES_LIST } from "@/data/industries";
import { IndustryIcon } from "@/components/IndustryIcon";
import { LOCALES } from "@/data/i18n";
import { buildLocalizedPath, useLocale } from "@/lib/locale";

type MenuKind = "services" | "industries" | null;

const FEATURED_SERVICES = [
  {
    slug: "digital-360",
    title: "Digital 360",
    subtitle: "Your whole marketing team working in sync",
    icon: LayoutGrid,
  },
  {
    slug: "seo",
    title: "SEO & AI Search",
    subtitle: "Be found in Google and in AI answers",
    icon: Search,
  },
  {
    slug: "google-ads",
    title: "PPC",
    subtitle: "Paid search that pays its way",
    icon: MousePointerClick,
  },
  {
    slug: "social-media",
    title: "Social Media Marketing",
    subtitle: "Reach and engage your audience",
    icon: Share2,
  },
  {
    slug: "email-marketing",
    title: "Email Marketing",
    subtitle: "Campaigns that bring customers back",
    icon: Mail,
  },
];

const SECONDARY_SERVICES = [
  {
    slug: "aeo-geo",
    title: "AEO & GEO",
    subtitle: "Citations in ChatGPT, Gemini & Perplexity",
    icon: Sparkles,
  },
  {
    slug: "meta-ads",
    title: "Meta Ads",
    subtitle: "Facebook & Instagram lead & ROAS funnels",
    icon: Megaphone,
  },
  {
    slug: "website-design",
    title: "Website Design & Dev",
    subtitle: "Fast, conversion-ready web builds",
    icon: Code,
  },
  {
    slug: "ecommerce",
    title: "eCommerce & Shopify",
    subtitle: "Storefronts & checkout conversion",
    icon: ShoppingBag,
  },
  {
    slug: "branding",
    title: "Branding & Identity",
    subtitle: "Logos, guidelines & visual systems",
    icon: Palette,
  },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuKind>(null);
  const [mobileSubmenu, setMobileSubmenu] = useState<MenuKind>(null);
  const [dropdownTop, setDropdownTop] = useState<number>(80);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | null>(null);
  const location = useLocation();
  const { locale, t, l, basePath } = useLocale();

  const isActive = (path: string) =>
    path === "/" ? basePath === "/" : basePath.startsWith(path);

  const updateTop = useCallback(() => {
    if (!navRef.current) return;
    setDropdownTop(navRef.current.getBoundingClientRect().bottom);
  }, []);

  const showMenu = (menu: Exclude<MenuKind, null>) => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    updateTop();
    setOpenMenu(menu);
  };

  const scheduleClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 140);
  };

  useEffect(() => {
    if (!openMenu) return;
    const onScrollOrResize = () => updateTop();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    window.addEventListener("scroll", onScrollOrResize, true);
    window.addEventListener("resize", onScrollOrResize);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", onScrollOrResize, true);
      window.removeEventListener("resize", onScrollOrResize);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [openMenu, updateTop]);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileSubmenu(null);
  }, [location.pathname]);

  return (
    <header>
      <nav
        ref={navRef}
        aria-label="Primary navigation"
        className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-border"
      >
        <div className="container mx-auto flex items-center justify-between h-20 px-4 sm:px-6 gap-3">
          <Link
            to={l("/")}
            className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
            aria-label="The Digital Coyotes Home"
          >
            <div className="h-12 w-[152px] sm:w-[172px] overflow-hidden flex items-center justify-center">
              <img
                src="/LOGOFINAL.png"
                alt="The Digital Coyotes"
                className="w-[172px] h-[172px] max-w-none object-contain mix-blend-multiply"
              />
            </div>
          </Link>

          <div className="hidden xl:flex items-center gap-5">
            <Link
              to={l("/about")}
              className={`text-sm font-medium transition-colors rounded px-1 py-0.5 ${
                isActive("/about") ? "text-primary" : "text-foreground/80 hover:text-primary"
              }`}
            >
              {t.nav.about}
            </Link>

            {/* Services Mega-Menu Trigger */}
            <div onMouseEnter={() => showMenu("services")} onMouseLeave={scheduleClose}>
              <button
                type="button"
                aria-expanded={openMenu === "services"}
                aria-haspopup="true"
                onClick={() => (openMenu === "services" ? setOpenMenu(null) : showMenu("services"))}
                className={`flex items-center gap-1 text-sm font-medium transition-colors rounded px-1 py-0.5 ${
                  isActive("/services") ? "text-primary" : "text-foreground/80 hover:text-primary"
                }`}
              >
                {t.nav.services}{" "}
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openMenu === "services" ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>

            {/* Industries Mega-Menu Trigger */}
            <div onMouseEnter={() => showMenu("industries")} onMouseLeave={scheduleClose}>
              <button
                type="button"
                aria-expanded={openMenu === "industries"}
                aria-haspopup="true"
                onClick={() =>
                  openMenu === "industries" ? setOpenMenu(null) : showMenu("industries")
                }
                className={`flex items-center gap-1 text-sm font-medium transition-colors rounded px-1 py-0.5 ${
                  isActive("/industries") ? "text-primary" : "text-foreground/80 hover:text-primary"
                }`}
              >
                {t.nav.industries}{" "}
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openMenu === "industries" ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>

            <Link
              to={l("/case-studies")}
              className={`text-sm font-medium transition-colors rounded px-1 py-0.5 ${
                isActive("/case-studies") ? "text-primary" : "text-foreground/80 hover:text-primary"
              }`}
            >
              {t.nav.caseStudies}
            </Link>

            <Link
              to={l("/clients")}
              className={`text-sm font-medium transition-colors rounded px-1 py-0.5 ${
                isActive("/clients") ? "text-primary" : "text-foreground/80 hover:text-primary"
              }`}
            >
              {t.nav.clients}
            </Link>

            <Link
              to={l("/insights")}
              className={`text-sm font-medium transition-colors rounded px-1 py-0.5 ${
                isActive("/insights") ? "text-primary" : "text-foreground/80 hover:text-primary"
              }`}
            >
              {t.nav.insights}
            </Link>

            <Link
              to={l("/contact")}
              className={`text-sm font-medium transition-colors rounded px-1 py-0.5 ${
                isActive("/contact") ? "text-primary" : "text-foreground/80 hover:text-primary"
              }`}
            >
              {t.nav.contact}
            </Link>
          </div>

          <div className="hidden xl:flex items-center gap-3">
            <div
              role="group"
              aria-label={t.nav.languageLabel}
              className="inline-flex items-center rounded-full border border-border bg-[#f8f7f5] p-1 gap-0.5"
            >
              <Globe className="w-3.5 h-3.5 text-muted-foreground mx-1.5" />
              {LOCALES.map((item) => (
                <Link
                  key={item.code}
                  to={buildLocalizedPath(basePath, item.code)}
                  title={item.label}
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-colors ${
                    locale === item.code
                      ? "bg-primary text-white"
                      : "text-foreground/75 hover:text-foreground"
                  }`}
                >
                  {item.short}
                </Link>
              ))}
            </div>

            <Link
              to={l("/contact#schedule-call")}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0a0a0a] text-white text-sm font-semibold rounded-full hover:bg-primary transition-colors shadow-md whitespace-nowrap"
            >
              <Calendar className="w-4 h-4" />
              <span>{locale === "ar-ae" ? "جدول مكالمة" : "Schedule A Call"}</span>
            </Link>
          </div>

          <div className="flex xl:hidden items-center gap-2">
            <div className="inline-flex items-center rounded-full border border-border bg-[#f8f7f5] p-0.5">
              {LOCALES.map((item) => (
                <Link
                  key={item.code}
                  to={buildLocalizedPath(basePath, item.code)}
                  className={`px-2 py-1 rounded-full text-[11px] font-semibold ${
                    locale === item.code ? "bg-primary text-white" : "text-foreground/75"
                  }`}
                >
                  {item.short}
                </Link>
              ))}
            </div>

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="p-2 rounded-lg text-foreground"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Desktop Services Mega-Menu (Warm peach card layout matching reference) */}
        {openMenu === "services" && (
          <div
            onMouseEnter={() => showMenu("services")}
            onMouseLeave={scheduleClose}
            style={{ top: dropdownTop }}
            className="hidden xl:block fixed left-0 right-0 z-[60] bg-white border-b border-border shadow-2xl"
          >
            <div className="container mx-auto px-6 py-7">
              <div className="grid grid-cols-12 gap-6">
                <div className="col-span-6 rounded-2xl bg-[#FFF7F2] p-5 border border-primary/10">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary mb-3 px-2">
                    Growth Channels &amp; Full-Funnel Pods
                  </p>
                  <div className="space-y-1">
                    {FEATURED_SERVICES.map((item) => (
                      <Link
                        key={item.slug}
                        to={l(`/services/${item.slug}`)}
                        onClick={() => setOpenMenu(null)}
                        className="group flex items-start gap-3.5 p-2.5 rounded-xl hover:bg-white transition-colors"
                      >
                        <item.icon className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <div>
                          <span className="block font-display font-semibold text-sm text-foreground group-hover:text-primary transition-colors">
                            {locale === "ar-ae"
                              ? t.serviceNames[item.slug]?.name ?? item.title
                              : item.title}
                          </span>
                          <span className="block text-xs text-muted-foreground mt-0.5">
                            {item.subtitle}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="col-span-6 rounded-2xl bg-[#FFF7F2] p-5 border border-primary/10">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary mb-3 px-2">
                    Web, Brand &amp; AI Search
                  </p>
                  <div className="space-y-1">
                    {SECONDARY_SERVICES.map((item) => (
                      <Link
                        key={item.slug}
                        to={l(`/services/${item.slug}`)}
                        onClick={() => setOpenMenu(null)}
                        className="group flex items-start gap-3.5 p-2.5 rounded-xl hover:bg-white transition-colors"
                      >
                        <item.icon className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <div>
                          <span className="block font-display font-semibold text-sm text-foreground group-hover:text-primary transition-colors">
                            {locale === "ar-ae"
                              ? t.serviceNames[item.slug]?.name ?? item.title
                              : item.title}
                          </span>
                          <span className="block text-xs text-muted-foreground mt-0.5">
                            {item.subtitle}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Desktop 3-Column Industries Mega-Menu matching reference screenshot */}
        {openMenu === "industries" && (
          <div
            onMouseEnter={() => showMenu("industries")}
            onMouseLeave={scheduleClose}
            style={{ top: dropdownTop }}
            className="hidden xl:block fixed left-0 right-0 z-[60] bg-white border-b border-border shadow-2xl"
          >
            <div className="container mx-auto px-6 py-7">
              <div className="grid grid-cols-3 gap-5">
                {([1, 2, 3] as const).map((col) => (
                  <div
                    key={col}
                    className="rounded-2xl bg-[#FFF7F2] p-4 border border-primary/10 space-y-1"
                  >
                    {INDUSTRIES_LIST.filter((i) => i.column === col).map((ind) => (
                      <Link
                        key={ind.slug}
                        to={l(`/industries/${ind.slug}`)}
                        onClick={() => setOpenMenu(null)}
                        className="group flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white transition-colors"
                      >
                        <IndustryIcon icon={ind.icon} className="w-4 h-4 text-primary shrink-0" />
                        <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                          {ind.name}
                        </span>
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-border flex items-center justify-between text-xs">
                <span className="text-muted-foreground">
                  23 specialized industry playbooks across India, UAE, UK &amp; US
                </span>
                <Link
                  to={l("/industries")}
                  onClick={() => setOpenMenu(null)}
                  className="font-semibold text-primary hover:underline"
                >
                  View all industries →
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="xl:hidden bg-white border-t border-border px-6 py-6 space-y-3 max-h-[82vh] overflow-y-auto shadow-xl">
            <Link to={l("/")} className="block py-1 font-medium text-foreground">
              {t.nav.home}
            </Link>
            <Link to={l("/about")} className="block py-1 font-medium text-foreground">
              {t.nav.about}
            </Link>

            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileSubmenu(mobileSubmenu === "services" ? null : "services")
                }
                className="w-full flex items-center justify-between py-1 font-medium text-foreground"
              >
                <span>{t.nav.services}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileSubmenu === "services" ? "rotate-180 text-primary" : ""
                  }`}
                />
              </button>
              {mobileSubmenu === "services" && (
                <div className="mt-2 grid grid-cols-1 gap-1.5 ps-3 border-s border-primary/30">
                  {CORE_SERVICES.map((s) => (
                    <Link
                      key={s.slug}
                      to={l(`/services/${s.slug}`)}
                      className="py-1 text-sm text-muted-foreground hover:text-primary"
                    >
                      {t.serviceNames[s.slug]?.name ?? s.navName}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileSubmenu(mobileSubmenu === "industries" ? null : "industries")
                }
                className="w-full flex items-center justify-between py-1 font-medium text-foreground"
              >
                <span>{t.nav.industries} (23)</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileSubmenu === "industries" ? "rotate-180 text-primary" : ""
                  }`}
                />
              </button>
              {mobileSubmenu === "industries" && (
                <div className="mt-2 grid grid-cols-2 gap-1.5 ps-3 border-s border-primary/30">
                  {INDUSTRIES_LIST.map((ind) => (
                    <Link
                      key={ind.slug}
                      to={l(`/industries/${ind.slug}`)}
                      className="py-1 text-xs text-muted-foreground hover:text-primary flex items-center gap-1.5"
                    >
                      <IndustryIcon icon={ind.icon} className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span>{ind.name}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to={l("/case-studies")} className="block py-1 font-medium text-foreground">
              {t.nav.caseStudies}
            </Link>
            <Link to={l("/clients")} className="block py-1 font-medium text-foreground">
              {t.nav.clients}
            </Link>
            <Link to={l("/insights")} className="block py-1 font-medium text-foreground">
              {t.nav.insights}
            </Link>
            <Link to={l("/contact")} className="block py-1 font-medium text-foreground">
              {t.nav.contact}
            </Link>
            <Link
              to={l("/contact")}
              className="block w-full text-center px-6 py-3 bg-primary text-white font-semibold rounded-full mt-2"
            >
              {t.nav.bookCall}
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
