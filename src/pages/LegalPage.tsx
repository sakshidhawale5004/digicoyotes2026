import Layout from "@/components/Layout";
import { SeoHead, buildBreadcrumbSchema } from "@/lib/seo";
import { Link } from "react-router-dom";
import { SITE } from "@/data/site";
import { useLocale } from "@/lib/locale";

interface LegalPageProps {
  kind: "privacy" | "terms" | "cookies";
}

const LEGAL_CONTENT = {
  privacy: {
    title: "Privacy Policy",
    metaTitle: "Privacy Policy | Digital Coyotes",
    metaDescription: "How Digital Coyotes collects, uses, and protects inquiry, analytics, and client contact data.",
    path: "/privacy-policy",
    updated: "4 December 2026",
    sections: [
      {
        heading: "1. Who we are",
        body: `Digital Coyotes ("we", "our", "us") is a digital marketing and web development agency headquartered at ${SITE.address.full}. You can reach our privacy contact at ${SITE.email}.`,
      },
      {
        heading: "2. Information we collect",
        body: "When you submit our contact or inquiry forms, we collect your name, email address, phone number, project brief, and service preferences. We also collect anonymized usage and traffic analytics through Google Analytics 4 when analytics cookies are permitted.",
      },
      {
        heading: "3. How we use your information",
        body: "We use your contact details solely to respond to project inquiries, prepare proposals, deliver contracted services, and send requested audits. We do not sell or rent client contact data to third parties.",
      },
      {
        heading: "4. International transfers & GDPR rights",
        body: `For clients in the UK, EU, UAE, US, and India, you may request access, correction, or deletion of your personal data at any time by emailing ${SITE.email}.`,
      },
    ],
  },
  terms: {
    title: "Terms of Service",
    metaTitle: "Terms of Service | Digital Coyotes",
    metaDescription: "Standard terms governing use of digitalcoyotes.com and engagement proposals.",
    path: "/terms",
    updated: "4 December 2026",
    sections: [
      {
        heading: "1. Website use",
        body: "By accessing digitalcoyotes.com, you agree to use this website lawfully and not attempt to disrupt, scrape, or compromise site infrastructure.",
      },
      {
        heading: "2. Proposals, timelines & pricing guides",
        body: "Pricing guides displayed on service pages are indicative starting ranges in INR, USD, AED, or GBP. Exact project scope, milestones, payment schedules, and intellectual property terms are defined in your signed Statement of Work (SOW).",
      },
      {
        heading: "3. Intellectual property",
        body: "All branding, code, copy, and visual assets on digitalcoyotes.com belong to Digital Coyotes or respective client owners showcased with permission.",
      },
      {
        heading: "4. Contact",
        body: `Questions regarding these terms or client NDAs can be directed to ${SITE.email}.`,
      },
    ],
  },
  cookies: {
    title: "Cookie Policy",
    metaTitle: "Cookie Policy | Digital Coyotes",
    metaDescription: "Details on essential and analytics cookies used on digitalcoyotes.com.",
    path: "/cookie-policy",
    updated: "4 December 2026",
    sections: [
      {
        heading: "1. Essential storage",
        body: "We store your cookie preference selection in local storage so we remember whether you chose Accept All or Essential Only.",
      },
      {
        heading: "2. Analytics cookies",
        body: "We use Google Analytics 4 (measurement ID G-M7FCMGF8K3) to understand page performance, mobile usability, and referral sources.",
      },
      {
        heading: "3. Managing your preferences",
        body: "You can reopen the Cookie Settings dialog at any time from the link in the website footer or clear cookies in your browser settings.",
      },
    ],
  },
};

const LegalPage = ({ kind }: LegalPageProps) => {
  const { t, l } = useLocale();
  const doc = LEGAL_CONTENT[kind];

  return (
    <Layout>
      <SeoHead
        title={doc.metaTitle}
        description={doc.metaDescription}
        path={doc.path}
        schemas={[
          buildBreadcrumbSchema([
            { name: t.nav.home, path: l("/") },
            { name: doc.title, path: l(doc.path) },
          ]),
        ]}
      />

      <section className="bg-[#f8f7f5] py-14 border-b border-border">
        <div className="container mx-auto px-6 max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground mb-4">
            <Link to={l("/")} className="hover:text-primary">{t.nav.home}</Link> / <span className="text-foreground">{doc.title}</span>
          </nav>
          <h1 className="font-display text-3xl md:text-5xl font-bold text-foreground">{doc.title}</h1>
          <p className="text-sm text-muted-foreground mt-3">Last updated: {doc.updated}</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 max-w-3xl space-y-8">
          {doc.sections.map((s) => (
            <div key={s.heading}>
              <h2 className="font-display text-xl font-bold text-foreground mb-2">{s.heading}</h2>
              <p className="text-muted-foreground leading-relaxed text-sm md:text-base">{s.body}</p>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default LegalPage;
