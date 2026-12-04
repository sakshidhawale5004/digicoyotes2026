import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Layout from "@/components/Layout";
import { SeoHead } from "@/lib/seo";
import { useLocale } from "@/lib/locale";

const NotFound = () => {
  const location = useLocation();
  const { t, l } = useLocale();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <Layout>
      <SeoHead
        title="Page Not Found | Digital Coyotes"
        description="The page you requested could not be found."
        path={location.pathname}
        noindex
      />
      <div className="flex min-h-[60vh] items-center justify-center bg-[#f8f7f5] px-6 py-24">
        <div className="text-center max-w-md">
          <p className="section-label mb-3">404</p>
          <h1 className="font-display text-4xl font-bold text-foreground mb-4">Page not found</h1>
          <p className="text-muted-foreground mb-8">
            The URL <code className="text-xs bg-white px-2 py-1 rounded border">{location.pathname}</code> does not exist.
          </p>
          <Link
            to={l("/")}
            className="inline-flex px-7 py-3.5 rounded-full bg-primary text-white font-semibold hover:opacity-90"
          >
            {t.nav.home}
          </Link>
        </div>
      </div>
    </Layout>
  );
};

export default NotFound;
