import Layout from "@/components/Layout";
import { SeoHead, buildArticleSchema, buildBreadcrumbSchema, buildOrganizationSchema } from "@/lib/seo";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { getInsightBySlug, INSIGHT_ARTICLES } from "@/data/insights";
import { useLocale } from "@/lib/locale";

const InsightDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const { l } = useLocale();
  const article = getInsightBySlug(slug);

  if (!article) {
    return (
      <Layout>
        <SeoHead
          title="Article Not Found | Digital Coyotes Insights"
          description="The requested article could not be found."
          path={`/insights/${slug ?? ""}`}
          noindex
        />
        <section className="py-28 bg-[#0a0a0a] text-white text-center">
          <div className="container mx-auto px-6">
            <h1 className="font-display text-4xl font-bold mb-4">Article not found</h1>
            <Link to={l("/insights")} className="text-primary hover:underline font-semibold">
              ← Back to Insights
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  const path = `/insights/${article.slug}`;

  return (
    <Layout>
      <SeoHead
        title={`${article.title} | Digital Coyotes`}
        description={article.excerpt}
        path={path}
        ogType="article"
        ogImage={article.image}
        schemas={[
          buildOrganizationSchema(),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Insights", path: "/insights" },
            { name: article.title, path },
          ]),
          buildArticleSchema({
            title: article.title,
            description: article.excerpt,
            path,
            datePublished: article.dateIso,
            authorName: article.author,
            authorRole: article.authorRole,
            image: article.image,
          }),
        ]}
      />

      <article className="bg-white">
        <header className="bg-[#f8f7f5] py-14 md:py-20 border-b border-border">
          <div className="container mx-auto px-6 max-w-4xl">
            <Link
              to={l("/insights")}
              className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-primary mb-6"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> All Insights
            </Link>
            <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground mb-4">
              <span className="px-3 py-1 rounded-full bg-primary text-white font-semibold">
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> {article.dateDisplay}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {article.readTime}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight">
              {article.title}
            </h1>

            <p className="mt-6 p-5 rounded-2xl bg-white border border-border text-base text-foreground/85 leading-relaxed">
              <strong className="text-primary">Key Takeaway: </strong>
              {article.answerSummary}
            </p>
          </div>
        </header>

        <div className="container mx-auto px-6 max-w-4xl py-12">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-72 md:h-96 object-cover rounded-3xl mb-10 border border-border"
          />

          <div className="space-y-8">
            {article.sections.map((sec) => (
              <section key={sec.heading}>
                <h2 className="font-display text-2xl font-bold text-foreground mb-3">
                  {sec.heading}
                </h2>
                <p className="text-muted-foreground leading-relaxed text-base">{sec.body}</p>
              </section>
            ))}
          </div>

          {/* Author E-E-A-T bio */}
          <div className="mt-12 p-6 rounded-2xl bg-[#f8f7f5] border border-border flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
              <User className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="font-display font-bold text-foreground">{article.author}</p>
              <p className="text-xs font-semibold text-primary mb-1">{article.authorRole} · Digital Coyotes</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{article.authorBio}</p>
            </div>
          </div>

          <div className="mt-12 pt-10 border-t border-border">
            <h3 className="font-display text-xl font-bold mb-4">More from Digital Coyotes</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {INSIGHT_ARTICLES.filter((a) => a.slug !== article.slug)
                .slice(0, 2)
                .map((rel) => (
                  <Link
                    key={rel.slug}
                    to={l(`/insights/${rel.slug}`)}
                    className="p-5 rounded-2xl border border-border hover:border-primary/50 transition-colors"
                  >
                    <p className="text-xs font-semibold text-primary mb-1">{rel.category}</p>
                    <p className="font-display font-bold text-base text-foreground">{rel.title}</p>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </article>
    </Layout>
  );
};

export default InsightDetail;
