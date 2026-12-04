import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { SeoHead, buildBreadcrumbSchema, buildOrganizationSchema } from "@/lib/seo";
import { Calendar, Clock, ArrowRight, Tag } from "lucide-react";
import { INSIGHT_ARTICLES } from "@/data/insights";
import { useLocale } from "@/lib/locale";

const categories = ["All", ...Array.from(new Set(INSIGHT_ARTICLES.map((b) => b.category)))];

const Insights = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const { l } = useLocale();

  const filtered =
    activeCategory === "All"
      ? INSIGHT_ARTICLES
      : INSIGHT_ARTICLES.filter((b) => b.category === activeCategory);

  const featured = INSIGHT_ARTICLES[0];
  const gridItems = activeCategory === "All" ? filtered.slice(1) : filtered;

  return (
    <Layout>
      <SeoHead
        title="Insights & Digital Growth Guides (2026) | Digital Coyotes"
        description="Practical guides on AEO/GEO, technical SEO, Meta Ads funnels, mobile conversion UX, and branding from the Digital Coyotes Mumbai team."
        path="/insights"
        schemas={[
          buildOrganizationSchema(),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Insights", path: "/insights" },
          ]),
        ]}
      />

      <section className="bg-[#0a0a0a] text-white py-16 md:py-22 border-b border-white/10">
        <div className="container mx-auto px-6 max-w-4xl">
          <p className="section-label mb-3">INSIGHTS &amp; GUIDES</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight">
            Playbooks on <span className="text-gradient-orange">SEO, AEO &amp; paid growth</span>
          </h1>
          <p className="text-white/75 text-base md:text-lg mt-4 leading-relaxed">
            Answer-first guides written by our strategists, designers, and engineers—covering search, AI visibility, Meta &amp; Google Ads, and conversion-focused web builds.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-8 bg-white border-b border-border">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap gap-2.5">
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
        </div>
      </section>

      {/* Articles */}
      <section className="py-16 bg-[#f8f7f5]">
        <div className="container mx-auto px-6">
          {activeCategory === "All" && (
            <Link
              to={l(`/insights/${featured.slug}`)}
              className="group mb-10 rounded-3xl overflow-hidden bg-white border border-border hover:border-primary/40 transition-all shadow-sm hover:shadow-xl md:flex block"
            >
              <div className="md:w-1/2 h-64 md:h-auto overflow-hidden">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="md:w-1/2 p-8 md:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-primary text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {featured.category}
                  </span>
                  <span className="text-xs text-muted-foreground uppercase tracking-widest font-semibold">
                    Latest Guide
                  </span>
                </div>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {featured.title}
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">{featured.excerpt}</p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-6">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" /> {featured.dateDisplay}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" /> {featured.readTime}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div>
                    <p className="text-sm font-semibold text-foreground">{featured.author}</p>
                    <p className="text-xs text-muted-foreground">{featured.authorRole}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    Read Article <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </Link>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {gridItems.map((blog) => (
              <Link
                key={blog.slug}
                to={l(`/insights/${blog.slug}`)}
                className="group flex flex-col rounded-2xl overflow-hidden bg-white border border-border hover:border-primary/40 transition-all hover:shadow-lg"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 bg-[#0a0a0a]/85 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {blog.category}
                  </span>
                </div>

                <div className="flex flex-col flex-1 p-6">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2.5">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {blog.dateDisplay}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {blog.readTime}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-foreground mb-2.5 group-hover:text-primary transition-colors leading-snug">
                    {blog.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-4">
                    {blog.excerpt}
                  </p>

                  <div className="flex items-center gap-1.5 text-xs text-primary font-semibold mb-4">
                    <Tag className="w-3.5 h-3.5" /> {blog.tag}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div>
                      <p className="text-xs font-semibold text-foreground">{blog.author}</p>
                      <p className="text-[11px] text-muted-foreground">{blog.authorRole}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                      Read <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Insights;
