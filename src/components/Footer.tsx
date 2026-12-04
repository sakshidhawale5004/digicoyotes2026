import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin, Calendar } from "lucide-react";
import logo from "@/assets/logo.png";
import { SITE } from "@/data/site";
import { CORE_SERVICES } from "@/data/services";
import { LOCALES } from "@/data/i18n";
import { buildLocalizedPath, useLocale } from "@/lib/locale";

const Footer = () => {
  const { locale, t, l, basePath } = useLocale();

  const openCookieSettings = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("dc:open-cookie-settings"));
    }
  };

  return (
    <footer className="relative z-10 bg-[#0a0a0a]/85 backdrop-blur-md text-white pb-20 md:pb-0">
      <div className="container mx-auto px-6 py-16 md:py-20 text-center border-b border-white/10">
        <p className="section-label mb-3">{t.footer.eyebrow}</p>
        <h2 className="font-display text-3xl md:text-5xl font-bold mb-6 max-w-3xl mx-auto">
          {t.footer.headingStart}{" "}
          <span className="text-gradient-orange">{t.footer.headingHighlight}</span>
        </h2>
        <p className="text-white/70 max-w-xl mx-auto mb-8 text-base">{t.footer.sub}</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to={l("/contact")}
            className="inline-flex px-8 py-4 bg-gradient-orange text-white font-semibold rounded-full hover:opacity-90 transition-opacity text-base"
          >
            {t.footer.primaryCta}
          </Link>
          <Link
            to={l("/contact#schedule-call")}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full border border-white/25 bg-white/[0.06] text-white font-semibold hover:border-primary hover:bg-white/10 transition-colors text-base"
          >
            <Calendar className="w-4 h-4" />
            <span>{locale === "ar-ae" ? "جدول مكالمة" : "Schedule A Call"}</span>
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src={logo} alt="Digital Coyotes" className="w-10 h-10 object-contain" />
            <span className="font-display font-bold text-xl tracking-tight">
              Digital <span className="text-primary">Coyotes</span>
            </span>
          </div>
          <p className="text-white/70 text-sm leading-relaxed mb-5">{t.footer.tagline}</p>
          <div className="flex gap-3 mb-5">
            <a
              href={SITE.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Digital Coyotes on LinkedIn"
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-primary hover:border-primary transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={SITE.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Digital Coyotes on Instagram"
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-primary hover:border-primary transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href={SITE.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Digital Coyotes on Facebook"
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-primary hover:border-primary transition-colors"
            >
              <Facebook className="w-4 h-4" />
            </a>
          </div>

          <div className="flex flex-wrap gap-2">
            {LOCALES.map((item) => (
              <Link
                key={item.code}
                to={buildLocalizedPath(basePath, item.code)}
                className={`px-3 py-1 rounded-full text-xs border transition-colors ${
                  locale === item.code
                    ? "border-primary bg-primary text-white"
                    : "border-white/20 text-white/70 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4 text-white">{t.footer.companyHeading}</h4>
          <div className="space-y-2.5 text-sm">
            <Link to={l("/about")} className="block text-white/70 hover:text-primary transition-colors">
              {t.nav.about}
            </Link>
            <Link to={l("/case-studies")} className="block text-white/70 hover:text-primary transition-colors">
              {t.nav.caseStudies}
            </Link>
            <Link to={l("/clients")} className="block text-white/70 hover:text-primary transition-colors">
              {t.nav.clients}
            </Link>
            <Link to={l("/insights")} className="block text-white/70 hover:text-primary transition-colors">
              {t.nav.insights}
            </Link>
            <Link to={l("/contact")} className="block text-white/70 hover:text-primary transition-colors">
              {t.nav.contact}
            </Link>
          </div>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4 text-white">{t.footer.servicesHeading}</h4>
          <div className="space-y-2.5 text-sm">
            {CORE_SERVICES.slice(0, 6).map((s) => (
              <Link
                key={s.slug}
                to={l(`/services/${s.slug}`)}
                className="block text-white/70 hover:text-primary transition-colors"
              >
                {t.serviceNames[s.slug]?.name ?? s.navName}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4 text-white">{t.footer.contactHeading}</h4>
          <div className="space-y-3 text-sm text-white/75">
            <a
              href={`mailto:${SITE.email}`}
              className="flex items-start gap-2.5 hover:text-primary transition-colors"
            >
              <Mail className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <span>{SITE.email}</span>
            </a>
            <a
              href={`tel:${SITE.phoneRaw}`}
              className="flex items-start gap-2.5 hover:text-primary transition-colors"
            >
              <Phone className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <span dir="ltr">{SITE.phone}</span>
            </a>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <span className="leading-relaxed">
                {SITE.address.line1}, {SITE.address.line2}, {SITE.address.city} {SITE.address.postalCode}
              </span>
            </div>
            <a
              href={SITE.founder.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-xs text-primary hover:underline pt-1"
            >
              {t.footer.founderLinkedIn}
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>
            © {new Date().getFullYear()} {SITE.name}. {t.footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to={l("/privacy-policy")} className="hover:text-white transition-colors">
              {t.footer.privacy}
            </Link>
            <Link to={l("/terms")} className="hover:text-white transition-colors">
              {t.footer.terms}
            </Link>
            <Link to={l("/cookie-policy")} className="hover:text-white transition-colors">
              {t.footer.cookies}
            </Link>
            <button
              type="button"
              onClick={openCookieSettings}
              className="hover:text-white transition-colors underline"
            >
              {t.footer.cookieSettings}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
