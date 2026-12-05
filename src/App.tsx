import { ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import PageTransition from "@/components/PageTransition";
import Loader from "@/components/Loader";
import { LocaleProvider } from "@/lib/locale";
import Index from "./pages/Index.tsx";
import About from "./pages/About.tsx";
import Contact from "./pages/Contact.tsx";
import ServicePage from "./pages/ServicePage.tsx";
import Clients from "./pages/Clients.tsx";
import Insights from "./pages/Insights.tsx";
import InsightDetail from "./pages/InsightDetail.tsx";
import CaseStudies from "./pages/CaseStudies.tsx";
import CaseStudyDetail from "./pages/CaseStudyDetail.tsx";
import IndustriesHub from "./pages/IndustriesHub.tsx";
import IndustryPage from "./pages/IndustryPage.tsx";
import LegalPage from "./pages/LegalPage.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const renderLocaleRoutes = (prefix: string) => [
  <Route key={`${prefix}-home`} path={prefix || "/"} element={<Index />} />,
  <Route key={`${prefix}-about`} path={`${prefix}/about`} element={<About />} />,
  <Route key={`${prefix}-contact`} path={`${prefix}/contact`} element={<Contact />} />,
  <Route key={`${prefix}-clients`} path={`${prefix}/clients`} element={<Clients />} />,
  <Route key={`${prefix}-cases`} path={`${prefix}/case-studies`} element={<CaseStudies />} />,
  <Route key={`${prefix}-case`} path={`${prefix}/case-studies/:slug`} element={<CaseStudyDetail />} />,
  <Route key={`${prefix}-insights`} path={`${prefix}/insights`} element={<Insights />} />,
  <Route key={`${prefix}-insight`} path={`${prefix}/insights/:slug`} element={<InsightDetail />} />,
  <Route key={`${prefix}-service`} path={`${prefix}/services/:slug`} element={<ServicePage />} />,
  <Route key={`${prefix}-industries`} path={`${prefix}/industries`} element={<IndustriesHub />} />,
  <Route key={`${prefix}-industry`} path={`${prefix}/industries/:slug`} element={<IndustryPage />} />,
  <Route key={`${prefix}-privacy`} path={`${prefix}/privacy-policy`} element={<LegalPage kind="privacy" />} />,
  <Route key={`${prefix}-terms`} path={`${prefix}/terms`} element={<LegalPage kind="terms" />} />,
  <Route key={`${prefix}-cookies`} path={`${prefix}/cookie-policy`} element={<LegalPage kind="cookies" />} />,
];

export const AppRoutes = () => (
  <LocaleProvider>
    <PageTransition>
      <Routes>
        {renderLocaleRoutes("")}
        {renderLocaleRoutes("/ar-ae")}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </PageTransition>
  </LocaleProvider>
);

export const AppShell = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      {children}
    </TooltipProvider>
  </QueryClientProvider>
);

const App = () => (
  <AppShell>
    <Loader />
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </AppShell>
);

export default App;
