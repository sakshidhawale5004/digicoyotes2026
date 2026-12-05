import Navbar from "./Navbar";
import Footer from "./Footer";
import CookieBanner from "./CookieBanner";
import Chatbot from "./Chatbot";
import CustomCursor from "./CustomCursor";
import ScrollHorizonBg from "./ScrollHorizonBg";
import ScrollProgressBar from "./ScrollProgressBar";
import { MessageCircle, ArrowUp, Phone, Calendar } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { SITE } from "@/data/site";
import { useLocale } from "@/lib/locale";

const Layout = ({
  children,
  noMainTopPadding = false,
}: {
  children: React.ReactNode;
  noMainTopPadding?: boolean;
}) => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { t, l } = useLocale();

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col">
      <ScrollHorizonBg />
      <ScrollProgressBar />
      <CustomCursor />
      <Navbar />
      <main className={`relative z-10 flex-1 ${noMainTopPadding ? "" : "pt-20"}`}>{children}</main>
      <Footer />
      <CookieBanner />
      <Chatbot />

      <div className="hidden md:block">
        <a
          href={SITE.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
        >
          <MessageCircle className="w-7 h-7 text-white" fill="white" />
        </a>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          className={`fixed bottom-6 right-24 z-50 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg hover:scale-105 transition-all duration-300 ${
            showScrollTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
          }`}
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      </div>

      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-md border-t border-white/15 px-3 py-2.5 grid grid-cols-3 gap-2">
        <a
          href={`tel:${SITE.phoneRaw}`}
          className="flex items-center justify-center gap-1.5 py-2 rounded-full bg-white/10 text-white text-xs font-semibold"
        >
          <Phone className="w-3.5 h-3.5 text-primary" /> {t.mobileBar.call}
        </a>
        <a
          href={SITE.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 py-2 rounded-full bg-[#25D366] text-white text-xs font-semibold"
        >
          <MessageCircle className="w-3.5 h-3.5" /> {t.mobileBar.whatsapp}
        </a>
        <Link
          to={l("/contact#schedule-call")}
          className="flex items-center justify-center gap-1.5 py-2 rounded-full bg-primary text-white text-xs font-semibold"
        >
          <Calendar className="w-3.5 h-3.5" /> {t.mobileBar.bookCall}
        </Link>
      </div>
    </div>
  );
};

export default Layout;
