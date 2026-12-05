import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Clock, Star } from "lucide-react";
import Layout from "@/components/Layout";
import { SeoHead, buildBreadcrumbSchema, buildOrganizationSchema } from "@/lib/seo";
import { INSIGHT_ARTICLES } from "@/data/insights";
import { SITE } from "@/data/site";
import { useLocale } from "@/lib/locale";
import surajPhoto from "@/assets/suraj-bakale.png";
import teamFreya from "@/assets/team-freya.png";
import teamDarshani from "@/assets/team-darshani.png";
import teamAshutosh from "@/assets/team-ashutosh.png";
import teamAtul from "@/assets/team-atul.png";

const AUTHOR_PHOTOS: Record<string, string> = {
  "Suraj Bakale": surajPhoto,
  "Freya Hariya": teamFreya,
  "Darshani Raut": teamDarshani,
  "Ashutosh Kale": teamAshutosh,
  "Atul G": teamAtul,
};

const CATEGORIES = ["All", ...Array.from(new Set(INSIGHT_ARTICLES.map((b) => b.category)))];
const AUTHORS = ["All Authors", ...Array.from(new Set(INSIGHT_ARTICLES.map((b) => b.author)))];
const PAGE_SIZE = 4;

const Insights = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedAuthor, setSelectedAuthor] = useState("All Authors");
  const [page, setPage] = useState(1);
  const { l } = useLocale();

  const featuredArticles = INSIGHT_ARTICLES.slice(0, 2);

  const filtered = INSIGHT_ARTICLES.filter((item) => {
    const matchCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchAuthor = selectedAuthor === "All Authors" || item.author === selectedAuthor;
    return matchCategory && matchAuthor;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleCategoryChange = (val: string) => {
    setSelectedCategory(val);
    setPage(1);
  };

  const handleAuthorChange = (val: string) => {
    setSelectedAuthor(val);
    setPage(1);
  };

  return (
    <Layout>
      <SeoHead
        title="Latest Thinking, Insights & News | Digital Coyotes"
        description="Practical insights on AEO/GEO, technical SEO, Meta Ads funnels, mobile conversion UX, and branding from the Digital Coyotes Mumbai team."
        path="/insights"
        schemas={[
          buildOrganizationSchema(),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Insights", path: "/insights" },
          ]),
        ]}
      />

      {/* 1. Coral-Orange Mesh Hero Section with 2 Featured Cards (Atomic Blog replica) */}
      <section
        className="relative z-10 rounded-b-[20px] pt-10 md:pt-16 pb-12 md:pb-16 overflow-hidden"
        style={{
          background:
            "radial-gradient(at 88% 22%, #FFE7DE 0%, #ff9b70 28%, #FC6D3A 64%, #e5521d 100%)",
        }}
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-14">
          {/* Translucent Review Pill */}
          <div className="w-fit flex flex-wrap items-center gap-3 px-4 sm:px-5 py-2.5 rounded-[5px] bg-white/15 backdrop-blur-xl mb-8">
            <div className="flex items-center gap-1" aria-label="Rated 4.9 out of 5">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} className="w-4 h-4 fill-[#FFB400] text-[#FFB400]" />
              ))}
            </div>
            <span className="text-xs sm:text-sm font-bold text-white capitalize">
              Rated {SITE.stats.googleRating} Across {SITE.stats.clientsCount} Brand Partners
            </span>
            <span className="text-xs font-bold text-white/90 tracking-wide">
              Google · Meta · Shopify
            </span>
          </div>

          {/* 55% Left / 40% Right Split Hero Header */}
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 lg:gap-14 mb-12 md:mb-14">
            <div className="lg:w-[56%]">
              <h1 className="font-display font-bold text-3xl sm:text-5xl xl:text-[60px] leading-[1.05] tracking-tight text-white">
                Latest Thinking, Insights and News from Digital Coyotes
              </h1>
            </div>

            <div className="lg:w-[40%] lg:pt-2">
              <p className="text-sm sm:text-base text-white/85 leading-relaxed mb-7">
                Answer-first guides written by our Mumbai strategists, designers, and engineers—covering search, AI visibility, paid media, and conversion-focused web builds.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5">
                <Link
                  to={l("/contact")}
                  className="inline-flex items-center justify-center px-8 py-3.5 rounded-[3px] bg-white hover:bg-[#1F1E1E] text-[#1F1E1E] hover:text-white font-bold text-sm transition-colors"
                >
                  Contact Us
                </Link>
                <Link
                  to={l("/case-studies")}
                  className="inline-flex items-center justify-center px-8 py-3.5 rounded-[3px] border border-white/45 bg-transparent hover:bg-white/15 text-white font-bold text-sm transition-colors"
                >
                  Case Studies
                </Link>
              </div>
            </div>
          </div>

          {/* 2 Side-by-Side Featured Cards inside Hero Bottom */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredArticles.map((article) => {
              const avatar = AUTHOR_PHOTOS[article.author] ?? surajPhoto;
              return (
                <Link
                  key={`feat-${article.slug}`}
                  to={l(`/insights/${article.slug}`)}
                  className="group bg-white rounded-[10px] overflow-hidden flex flex-col shadow-[0_18px_40px_-20px_rgba(0,0,0,0.22)]"
                >
                  <div className="p-5 pb-0">
                    <div className="relative h-[200px] sm:h-[235px] rounded-[8px] overflow-hidden bg-black/5">
                      <img
                        src={article.image}
                        alt={article.title}
                        loading="eager"
                        className="w-full h-full object-cover group-hover:scale-105 group-hover:blur-[2px] group-hover:brightness-75 transition-all duration-500"
                      />
                      <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-white text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        Read Article
                      </span>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 flex flex-col flex-1">
                    <span className="inline-block w-fit text-[12px] font-semibold text-[#FC6D3A] bg-[#FFE7DE] px-3 py-1 rounded-[4px] mb-3.5">
                      {article.category}
                    </span>

                    <h2 className="font-display font-bold text-xl md:text-[23px] leading-snug text-[#FC6D3A] group-hover:text-[#1F1E1E] transition-colors mb-4 flex-1">
                      {article.title}
                    </h2>

                    <div className="flex items-center gap-1.5 text-[13px] font-semibold text-[#1F1E1E] mb-5">
                      <Clock className="w-4 h-4 text-[#1F1E1E]" />
                      <span>{article.readTime}</span>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-[6px] bg-[#FFE7DE] overflow-hidden shrink-0">
                        <img
                          src={avatar}
                          alt={article.author}
                          className="w-full h-full object-cover object-top grayscale"
                        />
                      </div>
                      <div>
                        <p className="text-[13px] font-bold text-[#FC6D3A]">
                          {article.dateDisplay}
                        </p>
                        <p className="text-sm text-[#1F1E1E] font-normal mt-0.5">
                          Posted by <span className="font-semibold">{article.author}</span>
                        </p>
                      </div>
                    </div>

                    <div className="sm:hidden mt-5">
                      <span className="flex items-center justify-center w-full py-3 rounded-[3px] bg-[#1F1E1E] text-white text-[13px] font-bold">
                        Read Article
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Further Articles Section — White/Peach Gradient with Dropdown Filters & Horizontal List Cards */}
      <section
        className="relative z-[9] pt-16 md:pt-24 pb-20 md:pb-24 rounded-b-[20px] -mt-5"
        style={{
          background: "linear-gradient(to bottom, #FAFAFA 0%, #FFE7DE 100%)",
        }}
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-14 pt-4">
          {/* Header + Dropdown Filter Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10 md:mb-12">
            <h2 className="font-display font-bold text-3xl sm:text-[36px] md:text-[40px] leading-tight text-[#FC6D3A]">
              Further Articles
            </h2>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <span className="text-[13px] font-semibold text-[#1F1E1E]">Filter by:</span>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <label className="sr-only" htmlFor="insights-category-select">
                  Filter articles by category
                </label>
                <select
                  id="insights-category-select"
                  value={selectedCategory}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                  className="w-full sm:w-[240px] md:w-[280px] rounded-[2px] bg-[#1F1E1E] text-white px-4 py-2 text-[13px] font-semibold border border-[#1F1E1E] focus:outline-none focus:ring-2 focus:ring-[#FC6D3A] cursor-pointer"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>

                <label className="sr-only" htmlFor="insights-author-select">
                  Filter articles by author
                </label>
                <select
                  id="insights-author-select"
                  value={selectedAuthor}
                  onChange={(e) => handleAuthorChange(e.target.value)}
                  className="w-full sm:w-[190px] rounded-[2px] bg-white/80 text-[#1F1E1E] px-4 py-2 text-[13px] font-semibold border border-[#1F1E1E] focus:outline-none focus:ring-2 focus:ring-[#FC6D3A] cursor-pointer"
                >
                  {AUTHORS.map((author) => (
                    <option key={author} value={author}>
                      {author}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Horizontal List Cards on Desktop / Vertical Stack on Mobile */}
          {paginatedItems.length === 0 ? (
            <div className="rounded-[10px] bg-white p-12 text-center">
              <p className="font-display font-bold text-lg text-[#1F1E1E] mb-4">
                No articles match those filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSelectedAuthor("All Authors");
                  setPage(1);
                }}
                className="px-6 py-3 rounded-[3px] bg-[#1F1E1E] text-white text-sm font-bold"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="space-y-4 md:space-y-5">
              {paginatedItems.map((blog) => {
                const avatar = AUTHOR_PHOTOS[blog.author] ?? surajPhoto;
                return (
                  <Link
                    key={blog.slug}
                    to={l(`/insights/${blog.slug}`)}
                    className="group block sm:flex sm:flex-row bg-white rounded-[10px] overflow-hidden shadow-[0_6px_22px_-12px_rgba(0,0,0,0.08)] hover:shadow-[0_18px_38px_-16px_rgba(252,109,58,0.22)] transition-shadow"
                  >
                    {/* Mobile Layout (< sm) */}
                    <div className="sm:hidden p-5 flex flex-col gap-4">
                      <div>
                        <span className="inline-block text-[12px] font-semibold text-[#FC6D3A] bg-[#FFE7DE] px-3 py-1 rounded-[4px] mb-2.5">
                          {blog.category}
                        </span>
                        <h3 className="font-display font-bold text-xl leading-snug text-[#FC6D3A] line-clamp-2">
                          {blog.title}
                        </h3>
                        <div className="flex items-center gap-1.5 text-[13px] font-semibold text-[#1F1E1E] mt-2.5">
                          <Clock className="w-4 h-4" />
                          <span>{blog.readTime}</span>
                        </div>
                      </div>

                      <div className="aspect-[16/9] rounded-[8px] overflow-hidden bg-black/5">
                        <img
                          src={blog.image}
                          alt={blog.title}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex items-center gap-3.5">
                        <div className="w-14 h-14 rounded-[6px] bg-[#FFE7DE] overflow-hidden shrink-0">
                          <img
                            src={avatar}
                            alt={blog.author}
                            className="w-full h-full object-cover object-top grayscale"
                          />
                        </div>
                        <div>
                          <p className="text-[13px] font-bold text-[#FC6D3A]">{blog.dateDisplay}</p>
                          <p className="text-sm text-[#1F1E1E]">Posted by {blog.author}</p>
                        </div>
                      </div>

                      <span className="flex items-center justify-center w-full py-3 rounded-[3px] bg-[#1F1E1E] text-white text-[13px] font-bold">
                        Read Article
                      </span>
                    </div>

                    {/* Desktop Horizontal 3-Column Layout (>= sm) */}
                    <div className="hidden sm:flex sm:w-[168px] md:w-[185px] p-5 md:p-6 flex-col justify-between gap-4 shrink-0 border-r border-black/[0.04]">
                      <div>
                        <p className="text-[13px] font-bold text-[#FC6D3A]">{blog.dateDisplay}</p>
                        <p className="text-xs md:text-sm text-[#1F1E1E] mt-1 leading-snug">
                          Posted by <span className="font-semibold">{blog.author}</span>
                        </p>
                      </div>
                      <div className="w-[72px] h-[72px] md:w-20 md:h-20 rounded-[6px] bg-[#FFE7DE] overflow-hidden shrink-0">
                        <img
                          src={avatar}
                          alt={blog.author}
                          className="w-full h-full object-cover object-top grayscale"
                          loading="lazy"
                        />
                      </div>
                    </div>

                    <div className="hidden sm:flex flex-1 min-w-0 py-6 px-5 md:px-6 flex-col justify-between gap-3">
                      <div>
                        <span className="inline-block text-[12px] font-semibold text-[#FC6D3A] bg-[#FFE7DE] px-3 py-1 rounded-[4px] mb-3">
                          {blog.category}
                        </span>
                        <h3 className="font-display font-bold text-xl md:text-[24px] leading-snug text-[#FC6D3A] group-hover:text-[#1F1E1E] transition-colors line-clamp-2">
                          {blog.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-1.5 text-[13px] font-semibold text-[#1F1E1E]">
                        <Clock className="w-4 h-4 text-[#1F1E1E]" />
                        <span>{blog.readTime}</span>
                      </div>
                    </div>

                    <div className="hidden sm:block sm:w-[240px] md:w-[300px] p-5 pl-0 shrink-0">
                      <div className="relative h-full min-h-[168px] rounded-[8px] overflow-hidden bg-black/5">
                        <img
                          src={blog.image}
                          alt={blog.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 group-hover:blur-[2px] group-hover:brightness-50 transition-all duration-500"
                        />
                        <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-white text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          Read Article
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}

          {/* Square Atomic Pagination Bar */}
          {totalPages > 1 && (
            <nav
              aria-label="Blog pagination"
              className="flex items-center justify-center gap-2 mt-12"
            >
              <button
                type="button"
                aria-label="Previous page"
                disabled={safePage === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="w-10 h-10 rounded-[4px] border border-[#1F1E1E]/15 flex items-center justify-center text-[#1F1E1E] disabled:opacity-30 disabled:cursor-not-allowed hover:border-[#FC6D3A] hover:text-[#FC6D3A] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => setPage(pageNum)}
                  className={`w-10 h-10 rounded-[4px] text-[13px] font-bold border transition-colors ${
                    safePage === pageNum
                      ? "bg-[#FC6D3A] text-white border-[#FC6D3A]"
                      : "bg-white/70 border-[#1F1E1E]/15 text-[#1F1E1E] hover:border-[#FC6D3A] hover:text-[#FC6D3A]"
                  }`}
                >
                  {pageNum}
                </button>
              ))}

              <button
                type="button"
                aria-label="Next page"
                disabled={safePage === totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="w-10 h-10 rounded-[4px] border border-[#1F1E1E]/15 flex items-center justify-center text-[#1F1E1E] disabled:opacity-30 disabled:cursor-not-allowed hover:border-[#FC6D3A] hover:text-[#FC6D3A] transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </nav>
          )}
        </div>
      </section>

      {/* 3. Pre-Footer Statistics Section (Atomic replica, Zero Pricing) */}
      <section className="bg-[#FAFAFA] py-16 md:py-24">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-14 text-center">
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[48px] leading-[1.08] tracking-tight text-[#FC6D3A] mb-12">
            Statistics that Define Digital Coyotes
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-[10px] bg-[#FFE7DE] border border-[#FC6D3A]/15 p-9 md:p-10">
              <p className="font-display font-bold text-4xl sm:text-[44px] text-[#FC6D3A] leading-none" dir="ltr">
                {SITE.stats.projectsCount}
              </p>
              <p className="text-sm sm:text-base font-medium text-[#1F1E1E] mt-3">
                Projects &amp; Campaigns Shipped Globally
              </p>
            </div>
            <div className="rounded-[10px] bg-[#FFE7DE] border border-[#FC6D3A]/15 p-9 md:p-10">
              <p className="font-display font-bold text-4xl sm:text-[44px] text-[#FC6D3A] leading-none" dir="ltr">
                {SITE.stats.clientsCount}
              </p>
              <p className="text-sm sm:text-base font-medium text-[#1F1E1E] mt-3">
                Brands Partnered Across India, UAE, UK &amp; US
              </p>
            </div>
            <div className="rounded-[10px] bg-[#FFE7DE] border border-[#FC6D3A]/15 p-9 md:p-10">
              <p className="font-display font-bold text-4xl sm:text-[44px] text-[#FC6D3A] leading-none" dir="ltr">
                {SITE.stats.experienceYears}
              </p>
              <p className="text-sm sm:text-base font-medium text-[#1F1E1E] mt-3">
                Years Leading SEO, Paid Ads &amp; Web Engineering
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm font-bold text-[#1F1E1E]/75">
            {["Google Partner", "Meta Conversions API", "Shopify Storefronts", "AEO & GEO Citations"].map(
              (badge) => (
                <span
                  key={badge}
                  className="px-5 py-2.5 rounded-[4px] bg-white border border-black/10"
                >
                  {badge}
                </span>
              )
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Insights;
