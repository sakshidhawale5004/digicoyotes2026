import { useState, useRef, useEffect, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Globe, Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";
import { CORE_SERVICES } from "@/data/services";
import { LOCALES } from "@/data/i18n";
import { buildLocalizedPath, useLocale } from "@/lib/locale";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [dropdownPos, setDropdownPos] = useState<{ top: number; left: number } | null>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | null>(null);
  const location = useLocation();
  const { locale, t, l, basePath } = useLocale();

  const isActive = (path: string) =>
    path === "/" ? basePath === "/" : basePath.startsWith(path);

  const updatePosition = useCallback(() => {
    if (!triggerRef.current) return;
    const r = triggerRef.current.getBoundingClientRect();
    const maxLeft = typeof window !== "undefined" ? Math.max(16, window.innerWidth - 540) : r.left;
    setDropdownPos({ top: r.bottom, left: Math.min(r.left, maxLeft) });
  }, []);

  const openDropdown = () => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    updatePosition();
    setServicesOpen(true);
  };

  const scheduleClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setServicesOpen(false), 120);
  };

  useEffect(() => {
    if (!servicesOpen) return;
    const onScrollOrResize = () => updatePosition();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setServicesOpen(false);
    };
    window.addEventListener("scroll", onScrollOrResize, true);
    window.addEventListener("resize", onScrollOrResize);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", onScrollOrResize, true);
      window.removeEventListener("resize", onScrollOrResize);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [servicesOpen, updatePosition]);

  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header>
      <nav
        aria-label="Primary navigation"
        className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-border"
      >
        <div className="container mx-auto flex items-center justify-between h-20 px-4 sm:px-6 gap-4">
          <Link
            to={l("/")}
            className="flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
          >
            <img src={logo} alt="Digital Coyotes" className="w-10 h-10 object-contain" />
            <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-foreground">
              Digital <span className="text-primary">Coyotes</span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-6">
            <Link
              to={l("/about")}
              className={`text-sm font-medium transition-colors rounded px-1 py-0.5 ${
                isActive("/about") ? "text-primary" : "text-foreground/80 hover:text-primary"
              }`}
            >
              {t.nav.about}
            </Link>

            <div
              ref={triggerRef}
              onMouseEnter={openDropdown}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => (servicesOpen ? setServicesOpen(false) : openDropdown())}
                className={`flex items-center gap-1 text-sm font-medium transition-colors rounded px-1 py-0.5 ${
                  isActive("/services") ? "text-primary" : "text-foreground/80 hover:text-primary"
                }`}
              >
                {t.nav.services}{" "}
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                />
              </button>
            </div>

            {dropdownPos && (
              <div
                onMouseEnter={openDropdown}
                onMouseLeave={scheduleClose}
                style={{
                  position: "fixed",
                  top: dropdownPos.top,
                  left: dropdownPos.left,
                  width: 520,
                  pointerEvents: servicesOpen ? "auto" : "none",
                }}
                className={`z-[60] transition-opacity duration-150 ${
                  servicesOpen ? "opacity-100" : "opacity-0"
                }`}
              >
                <div className="pt-3">
                  <div className="bg-[#0f0f0f] text-white rounded-2xl p-3 shadow-2xl border border-white/10 grid grid-cols-2 gap-1.5">
                    {CORE_SERVICES.map((s) => {
                      const localized = t.serviceNames[s.slug];
                      return (
                        <Link
                          key={s.slug}
                          to={l(`/services/${s.slug}`)}
                          className="block px-3.5 py-2.5 text-sm font-medium text-white/90 hover:bg-primary hover:text-white rounded-xl transition-colors"
                          onClick={() => setServicesOpen(false)}
                        >
                          <span className="block font-semibold">{localized?.name ?? s.navName}</span>
                          <span className="block text-xs text-white/60 line-clamp-1 mt-0.5">
                            {localized?.price ?? s.pricingGuide}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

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

          <div className="hidden lg:flex items-center gap-3">
            {/* Language / Region Switcher: EN | US | Arabic Dubai */}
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
              to={l("/contact")}
              className="inline-flex px-5 py-2.5 bg-[#0a0a0a] text-white text-sm font-semibold rounded-full hover:bg-primary transition-colors shadow-md whitespace-nowrap"
            >
              {t.nav.bookCall}
            </Link>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            {/* Compact mobile switcher */}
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

        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-border px-6 py-6 space-y-4 max-h-[80vh] overflow-y-auto shadow-xl">
            <Link to={l("/")} className="block font-medium text-foreground">
              {t.nav.home}
            </Link>
            <Link to={l("/about")} className="block font-medium text-foreground">
              {t.nav.about}
            </Link>
            <div>
              <p className="font-medium text-foreground mb-2">{t.nav.services}</p>
              <div className="grid grid-cols-1 gap-1.5 ps-3 border-s border-border">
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
            </div>
            <Link to={l("/case-studies")} className="block font-medium text-foreground">
              {t.nav.caseStudies}
            </Link>
            <Link to={l("/clients")} className="block font-medium text-foreground">
              {t.nav.clients}
            </Link>
            <Link to={l("/insights")} className="block font-medium text-foreground">
              {t.nav.insights}
            </Link>
            <Link to={l("/contact")} className="block font-medium text-foreground">
              {t.nav.contact}
            </Link>
            <Link
              to={l("/contact")}
              className="block w-full text-center px-6 py-3 bg-primary text-white font-semibold rounded-full"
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
