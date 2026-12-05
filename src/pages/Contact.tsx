import Layout from "@/components/Layout";
import HeroSlider from "@/components/HeroSlider";
import ScheduleCall from "@/components/ScheduleCall";
import { SeoHead, buildBreadcrumbSchema, buildOrganizationSchema } from "@/lib/seo";
import { Mail, Phone, MapPin, CheckCircle2, Clock, Globe } from "lucide-react";
import { useState } from "react";
import { SITE } from "@/data/site";
import { CORE_SERVICES } from "@/data/services";
import { useLocale } from "@/lib/locale";

const ContactPage = () => {
  const { t, l } = useLocale();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    timeline: "",
    website: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "",
      timeline: "",
      website: "",
      message: "",
    });
  };

  return (
    <Layout>
      <SeoHead
        title={t.contact.seoTitle}
        description={t.contact.seoDescription}
        path="/contact"
        schemas={[
          buildOrganizationSchema(),
          buildBreadcrumbSchema([
            { name: t.nav.home, path: l("/") },
            { name: t.nav.contact, path: l("/contact") },
          ]),
        ]}
      />

      <HeroSlider
        label={t.contact.label}
        title={t.contact.title}
        highlight={t.contact.highlight}
        description={t.contact.description}
        ctaText={t.contact.cta}
        ctaLink="#schedule-call"
        secondaryCtaText={t.contact.secondaryCta}
        secondaryCtaLink={l("/case-studies")}
        visual={
          <div className="rounded-3xl border border-border bg-white shadow-xl p-6 sm:p-7 space-y-5">
            <div className="rounded-2xl overflow-hidden border border-border aspect-[16/9] bg-muted">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1000&q=80&auto=format&fit=crop"
                alt="Digital Coyotes senior strategy desk reviewing campaign architecture"
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex items-center justify-between border-b border-border pb-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                <Globe className="w-4 h-4" /> Direct Strategy Desk
              </span>
              <span className="text-xs font-medium text-muted-foreground">1-Business-Day SLA</span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              {[
                { city: "Mumbai HQ", zone: "IST · Primary Studio" },
                { city: "Dubai / UAE", zone: "GST · 1.5h Overlap" },
                { city: "London / UK", zone: "GMT · Daily Sync" },
                { city: "New York / US", zone: "EST · Morning Overlap" },
              ].map((hub) => (
                <div key={hub.city} className="p-3.5 rounded-2xl bg-[#f8f7f5] border border-border">
                  <p className="font-display font-bold text-sm text-foreground">{hub.city}</p>
                  <p className="text-muted-foreground mt-0.5">{hub.zone}</p>
                </div>
              ))}
            </div>
            <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground border-t border-border">
              <span dir="ltr" className="font-semibold text-foreground">{SITE.email}</span>
              <span dir="ltr" className="font-semibold text-primary">{SITE.phone}</span>
            </div>
          </div>
        }
      />

      <ScheduleCall />

      <section id="contact-form" className="py-20 bg-white">
        <div className="container mx-auto px-6 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">{t.contact.formTitle}</h2>
            <p className="text-sm text-muted-foreground mb-8">
              {t.contact.whatsappLead}{" "}
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-semibold hover:underline"
                dir="ltr"
              >
                {SITE.phone}
              </a>
              .
            </p>

            {submitted ? (
              <div className="p-8 rounded-2xl border border-primary/30 bg-[#f8f7f5] space-y-3">
                <CheckCircle2 className="w-10 h-10 text-primary" />
                <h3 className="font-display text-xl font-bold">Inquiry received</h3>
                <p className="text-sm text-muted-foreground">
                  Thank you for reaching out. Our strategy desk will respond via email or WhatsApp within 1 business day.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-semibold text-primary hover:underline pt-2"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium mb-1.5">
                      {t.contact.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-[#f8f7f5]/60 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium mb-1.5">
                      {t.contact.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-[#f8f7f5]/60 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                      placeholder="name@company.com"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-phone" className="block text-sm font-medium mb-1.5">
                      {t.contact.phoneLabel}
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-[#f8f7f5]/60 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                      placeholder="+971 / +1 / +44 / +91"
                      dir="ltr"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-website" className="block text-sm font-medium mb-1.5">
                      {t.contact.websiteLabel}
                    </label>
                    <input
                      id="contact-website"
                      type="url"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-[#f8f7f5]/60 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                      placeholder="https://yourbrand.com"
                      dir="ltr"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-service" className="block text-sm font-medium mb-1.5">
                      {t.contact.serviceLabel}
                    </label>
                    <select
                      id="contact-service"
                      required
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-[#f8f7f5]/60 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                    >
                      <option value="">--</option>
                      {CORE_SERVICES.map((s) => (
                        <option key={s.slug} value={s.navName}>
                          {t.serviceNames[s.slug]?.name ?? s.navName}
                        </option>
                      ))}
                      <option value="Digital 360 Pod">Digital 360 Full-Funnel Pod</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="contact-timeline" className="block text-sm font-medium mb-1.5">
                      {t.contact.timelineLabel}
                    </label>
                    <select
                      id="contact-timeline"
                      value={formData.timeline}
                      onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-[#f8f7f5]/60 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                    >
                      <option value="">--</option>
                      <option value="Immediate (this week)">Immediate (this week)</option>
                      <option value="Within 30 days">Within 30 days</option>
                      <option value="Next quarter">Next quarter</option>
                      <option value="48-hour audit first">48-hour audit first</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium mb-1.5">
                    {t.contact.goalsLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-[#f8f7f5]/60 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="px-8 py-4 bg-primary text-white font-semibold rounded-full hover:opacity-90 transition-opacity"
                >
                  {t.contact.submit}
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-display text-2xl font-bold mb-4">{t.contact.directChannels}</h2>

            <a
              href={`mailto:${SITE.email}`}
              className="flex items-start gap-4 p-5 rounded-2xl border border-border hover:border-primary/40 transition-colors"
            >
              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-base">Email</h3>
                <p className="text-muted-foreground text-sm" dir="ltr">{SITE.email}</p>
              </div>
            </a>

            <a
              href={`tel:${SITE.phoneRaw}`}
              className="flex items-start gap-4 p-5 rounded-2xl border border-border hover:border-primary/40 transition-colors"
            >
              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-base">Phone &amp; WhatsApp</h3>
                <p className="text-muted-foreground text-sm" dir="ltr">{SITE.phone}</p>
              </div>
            </a>

            <div className="flex items-start gap-4 p-5 rounded-2xl border border-border">
              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-base">{t.contact.hoursTitle}</h3>
                <p className="text-muted-foreground text-sm">{t.contact.hoursBody}</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 rounded-2xl border border-border">
              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-base">{t.contact.officeTitle}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{SITE.address.full}</p>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-border h-60">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3768.2!2d72.8!3d19.18!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b7b1a0b1b1b1%3A0x1234567890abcdef!2sExpress%20Zone%2C%20Western%20Express%20Hwy%2C%20Malad%20East%2C%20Mumbai%2C%20Maharashtra%20400063!5e0!3m2!1sen!2sin!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Digital Coyotes Mumbai Office Location"
              />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ContactPage;
