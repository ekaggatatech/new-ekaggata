import { useEffect, useState } from "react";
import { Header } from "./components/Header";
import { AboutPage } from "./pages/AboutPage";
import { CareersPage } from "./pages/CareersPage";
import { LegalPage } from "./pages/LegalPage";
import { LifePage } from "./pages/LifePage";
import { AiPage, IndustriesPage, ServicesPage } from "./pages/PracticePage";
import { ProductsPage } from "./pages/ProductsPage";
import { ContactPage } from "./pages/ContactPage";
import { CaseStudyPage } from "./pages/CaseStudyPage";
import { AiArticlePage } from "./pages/AiArticlePage";
import { TradeLifecyclePage } from "./pages/TradeLifecyclePage";
import { ArticlePage } from "./pages/ArticlePage";
import { ImplementationCaseStudyPage } from "./pages/ImplementationCaseStudyPage";
import { InsightsPage } from "./pages/InsightsPage";
import { WhitepaperPage } from "./pages/WhitepaperPage";
import { readRoute, type PageName } from "./route";
import { AiEngineering } from "./sections/AiEngineering";
import { Capabilities } from "./sections/Capabilities";
import { Certifications } from "./sections/Certifications";
import { ContactBand } from "./sections/ContactBand";
import { CultureBand } from "./sections/CultureBand";
import { Footer } from "./sections/Footer";
import { Hero } from "./sections/Hero";
import { HourMakerShowcase } from "./sections/HourMakerShowcase";
import { IndustriesServe } from "./sections/IndustriesServe";
import { Insights } from "./sections/Insights";
import { InvestmentBanking } from "./sections/InvestmentBanking";
import { NumbersBand } from "./sections/NumbersBand";
import { TechEcosystem } from "./sections/TechEcosystem";
import { TrustStrip } from "./sections/TrustStrip";
import { WhyEkaggata } from "./sections/WhyEkaggata";
import { usePageMotion } from "./usePageMotion";

function InsightRoute({ slug }: { slug?: string }) {
  if (slug === "mast-bom") return <CaseStudyPage />;
  if (slug === "connected-capital-markets") return <WhitepaperPage />;
  if (slug === "front-to-back-operations") return <ArticlePage />;
  if (slug === "enterprise-ai-investment-banking") return <AiArticlePage />;
  if (slug === "connected-trade-lifecycle") return <TradeLifecyclePage />;
  if (slug === "investment-banking-implementation") return <ImplementationCaseStudyPage />;
  return <InsightsPage />;
}

export default function App() {
  const [page, setPage] = useState<PageName>(readRoute);
  const [hash, setHash] = useState(() => window.location.hash);
  const insightSlug = hash.split("/")[2];
  usePageMotion(page === "insights" ? `${page}/${insightSlug ?? ""}` : page);

  useEffect(() => {
    const onHash = () => {
      setHash(window.location.hash);
      setPage(readRoute());
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    const parts = hash.split("/");
    const anchor = parts[2];
    if (anchor) {
      const target = document.getElementById(anchor);
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    if (page === "home") {
      const id = hash.replace(/^#/, "");
      if (id && !id.startsWith("/")) {
        document.getElementById(id)?.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [hash, page]);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        {page === "about" ? <AboutPage /> : null}
        {page === "insights" ? <InsightRoute slug={insightSlug} /> : null}
        {page === "contact" ? <ContactPage /> : null}
        {page === "industries" ? <IndustriesPage /> : null}
        {page === "services" ? <ServicesPage /> : null}
        {page === "ai" ? <AiPage /> : null}
        {page === "products" ? <ProductsPage /> : null}
        {page === "careers" ? <CareersPage /> : null}
        {page === "life" ? <LifePage /> : null}
        {page === "privacy" ? <LegalPage slug="privacy" /> : null}
        {page === "terms" ? <LegalPage slug="terms" /> : null}
        {page === "home" ? (
          <>
            <Hero />
            <TrustStrip />
            <Capabilities />
            <TechEcosystem />
            <AiEngineering />
            <InvestmentBanking />
            <HourMakerShowcase />
            <IndustriesServe />
            <WhyEkaggata />
            <NumbersBand />
            <Insights />
            <CultureBand />
            <Certifications />
            <ContactBand />
          </>
        ) : null}
      </main>
      <Footer />
    </>
  );
}