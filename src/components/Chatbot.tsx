import { useState, useRef, useEffect } from "react";
import { X, Send, Bot, User, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";
import { SITE } from "@/data/site";
import { useLocale } from "@/lib/locale";

const qaDatabase = [
  {
    keywords: ["service", "offer", "do", "what", "seo", "ads", "web", "360", "email"],
    answer:
      "Digital Coyotes offers SEO & AI Search (AEO/GEO), Meta & Google Ads (PPC), Website Design & Development, eCommerce & Shopify, Branding, Social Media, Email Marketing, and Digital 360 full-funnel teams.",
  },
  {
    keywords: ["scope", "proposal", "quote", "start", "kickoff", "timeline", "retainer", "price", "cost", "pricing", "budget"],
    answer:
      "Every engagement is custom-scoped around your channels, goals, and timeline. Share your website URL on our Contact page or book a 30-min call at /contact#schedule-call for a tailored 48-hour audit and roadmap.",
  },
  {
    keywords: ["schedule", "call", "book", "meeting", "appointment", "calendar"],
    answer:
      "You can pick a 30-minute slot in your timezone right on our Contact page (#schedule-call), or click Schedule A Call below.",
  },
  {
    keywords: ["contact", "email", "phone", "reach", "whatsapp", "address", "mumbai"],
    answer: `Email us at ${SITE.email}, call or WhatsApp ${SITE.phone}, or visit our Malad East, Mumbai office.`,
  },
  {
    keywords: ["about", "who", "company", "history", "founder", "suraj"],
    answer: `Digital Coyotes was founded in 2021 in Mumbai by ${SITE.founder.name} with 8+ years of industry expertise. We have delivered 400+ projects across 28+ brand partners in India, UAE, UK, and US.`,
  },
  {
    keywords: ["industry", "industries", "dental", "healthcare", "real estate", "saas", "b2b", "white label"],
    answer:
      "We serve 23 specialized industries including Dental, Healthcare, Law Firms, Real Estate, SaaS, B2B, eCommerce, Hospitality, Beauty, Solar, Retail, and White Label agency partnerships.",
  },
  {
    keywords: ["portfolio", "work", "client", "project", "case"],
    answer:
      "Check out our Case Studies page for detailed breakdowns across Athena Global Logistics, Dermatiqua, Trillium Real Estate, and Shree Hospital.",
  },
  {
    keywords: ["hello", "hi", "hey"],
    answer: "Hi! Ask me about Digital Coyotes services, case studies, 23 industries, or booking a strategy call.",
  },
];

const QUICK_PROMPTS = ["Services", "Case studies", "Schedule a call", "Industries"];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ text: string; isBot: boolean }[]>([
    {
      text: "Hi there! I am the Digital Coyotes assistant. How can I help you today?",
      isBot: true,
    },
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { l } = useLocale();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = (textToSend: string) => {
    const userMessage = textToSend.trim();
    if (!userMessage) return;

    setMessages((prev) => [...prev, { text: userMessage, isBot: false }]);
    setInput("");

    setTimeout(() => {
      const lowercaseInput = userMessage.toLowerCase();
      let foundAnswer =
        "I can help with our 10 core services, 23 industries, case studies, or scheduling a 30-min call at /contact#schedule-call.";

      for (const qa of qaDatabase) {
        if (qa.keywords.some((keyword) => lowercaseInput.includes(keyword))) {
          foundAnswer = qa.answer;
          break;
        }
      }

      setMessages((prev) => [...prev, { text: foundAnswer, isBot: true }]);
    }, 350);
  };

  const handleSend = (e?: React.FormEvent) => {
    e?.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open Coyote Assistant"
        className={`fixed bottom-20 right-4 md:bottom-6 md:right-40 z-[65] h-12 md:h-14 px-4 md:px-5 bg-gradient-orange text-white rounded-full shadow-[0_12px_30px_-8px_rgba(255,90,31,0.65)] hover:scale-105 transition-transform items-center gap-2 font-semibold ${
          isOpen ? "hidden" : "flex"
        }`}
      >
        <MessageSquare className="w-5 h-5" />
        <span className="text-xs md:text-sm">Coyote Assistant</span>
      </button>

      {isOpen && (
        <div
          className="fixed bottom-20 right-4 md:bottom-6 md:right-6 w-[min(92vw,370px)] bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden z-[90] flex flex-col h-[480px] max-h-[75vh]"
        >
            {/* Header */}
            <div className="bg-[#0a0a0a] text-white p-4 flex justify-between items-center">
              <div className="flex items-center gap-2.5">
                <Bot className="w-5 h-5 text-[#ff5a1f]" />
                <span className="font-display font-semibold text-sm">Coyote Assistant</span>
              </div>
              <button
                type="button"
                aria-label="Close Coyote Assistant"
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 p-4 overflow-y-auto bg-gray-50 flex flex-col gap-3.5">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex gap-2.5 max-w-[88%] ${
                    msg.isBot ? "self-start" : "self-end flex-row-reverse"
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                      msg.isBot ? "bg-[#ff5a1f] text-white" : "bg-gray-200 text-gray-700"
                    }`}
                  >
                    {msg.isBot ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                  </div>
                  <div
                    className={`p-3 rounded-2xl text-sm leading-relaxed ${
                      msg.isBot
                        ? "bg-white border border-gray-200 text-gray-800 rounded-tl-none"
                        : "bg-[#0a0a0a] text-white rounded-tr-none"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Quick action chips */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {QUICK_PROMPTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="px-3 py-1 rounded-full bg-white border border-gray-200 hover:border-[#ff5a1f] text-xs font-medium text-gray-700 hover:text-[#ff5a1f] transition-colors"
                  >
                    {q}
                  </button>
                ))}
                <Link
                  to={l("/contact#schedule-call")}
                  onClick={() => setIsOpen(false)}
                  className="px-3 py-1 rounded-full bg-[#FFF3EC] border border-[#ff5a1f]/30 text-xs font-semibold text-[#ff5a1f] hover:bg-[#ff5a1f] hover:text-white transition-colors"
                >
                  Schedule A Call →
                </Link>
              </div>
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={handleSend} className="p-3.5 bg-white border-t border-gray-200 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about our services..."
                className="flex-1 bg-gray-100 text-gray-900 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff5a1f]/50"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="p-2.5 bg-[#ff5a1f] text-white rounded-full hover:bg-[#e04d19] transition-colors disabled:opacity-50"
                disabled={!input.trim()}
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
      )}
    </>
  );
}
