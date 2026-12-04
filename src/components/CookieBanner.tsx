import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Cookie, X } from "lucide-react";
import { useLocale } from "@/lib/locale";

const CONSENT_KEY = "dc_cookie_consent_v1";

const CookieBanner = () => {
  const [visible, setVisible] = useState(false);
  const { t, l } = useLocale();

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_KEY);
      if (!saved) setVisible(true);
    } catch {
      setVisible(true);
    }

    const handleOpenSettings = () => setVisible(true);
    window.addEventListener("dc:open-cookie-settings", handleOpenSettings);
    return () => window.removeEventListener("dc:open-cookie-settings", handleOpenSettings);
  }, []);

  const saveChoice = (choice: "all" | "essential") => {
    try {
      window.localStorage.setItem(
        CONSENT_KEY,
        JSON.stringify({ choice, updatedAt: new Date().toISOString() })
      );
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label={t.cookieBanner.title}
      className="fixed bottom-20 md:bottom-6 left-4 right-4 md:left-6 md:right-auto md:max-w-md z-[70] rounded-2xl bg-[#0f0f0f] text-white border border-white/15 shadow-2xl p-5"
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="flex items-center gap-2 text-primary font-display font-semibold text-sm">
          <Cookie className="w-4 h-4 shrink-0" />
          <span>{t.cookieBanner.title}</span>
        </div>
        <button
          type="button"
          onClick={() => saveChoice("essential")}
          aria-label="Dismiss cookie banner"
          className="text-white/60 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      <p className="text-xs text-white/80 leading-relaxed mb-4">
        {t.cookieBanner.body}{" "}
        <Link to={l("/cookie-policy")} className="text-primary underline hover:text-primary/80">
          {t.footer.cookies}
        </Link>{" "}
        ·{" "}
        <Link to={l("/privacy-policy")} className="text-primary underline hover:text-primary/80">
          {t.footer.privacy}
        </Link>
      </p>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => saveChoice("all")}
          className="px-4 py-2 rounded-full bg-primary text-white text-xs font-semibold hover:opacity-90 transition-opacity"
        >
          {t.cookieBanner.acceptAll}
        </button>
        <button
          type="button"
          onClick={() => saveChoice("essential")}
          className="px-4 py-2 rounded-full border border-white/20 text-white/90 text-xs font-semibold hover:bg-white/10 transition-colors"
        >
          {t.cookieBanner.essentialOnly}
        </button>
      </div>
    </div>
  );
};

export default CookieBanner;
