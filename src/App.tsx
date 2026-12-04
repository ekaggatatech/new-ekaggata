import { useEffect, useState } from "react";
import { Header } from "./components/Header";
import { AboutPage } from "./pages/AboutPage";
import { CareersPage } from "./pages/CareersPage";
import { AiPage, IndustriesPage, ServicesPage } from "./pages/PracticePage";
import { ProductsPage } from "./pages/ProductsPage";
import { ContactPage } from "./pages/ContactPage";
import { InsightsPage } from "./pages/InsightsPage";
import { readRoute, type PageName } from "./route";
import { Capabilities } from "./sections/Capabilities";
import { Certifications } from "./sections/Certifications";
import { Clients } from "./sections/Clients";
import { ContactBand } from "./sections/ContactBand";
import { Ecosystem } from "./sections/Ecosystem";
import { Engagements } from "./sections/Engagements";
import { Footer } from "./sections/Footer";
import { Hero } from "./sections/Hero";
import { Industries } from "./sections/Industries";
import { Insights } from "./sections/Insights";
import { Intro } from "./sections/Intro";
import { Outcomes } from "./sections/Outcomes";
import { Reviews } from "./sections/Reviews";
import { Services } from "./sections/Services";
import { Specialisation } from "./sections/Specialisation";
import { Technology } from "./sections/Technology";
import { usePageMotion } from "./usePageMotion";

export default function App() {
  const [page, setPage] = useState<PageName>(readRoute);
  const [hash, setHash] = useState(() => window.location.hash);
  usePageMotion(page);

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
        {page === "insights" ? <InsightsPage /> : null}
        {page === "contact" ? <ContactPage /> : null}
        {page === "industries" ? <IndustriesPage /> : null}
        {page === "services" ? <ServicesPage /> : null}
        {page === "ai" ? <AiPage /> : null}
        {page === "products" ? <ProductsPage /> : null}
        {page === "careers" ? <CareersPage /> : null}
        {page === "home" ? (
          <>
            <Hero />
            <Intro />
            <Capabilities />
            <Services />
            <Specialisation />
            <Industries />
            <Outcomes />
            <Clients />
            <Certifications />
            <Technology />
            <Engagements />
            <Ecosystem />
            <Insights />
            <Reviews />
            <ContactBand />
          </>
        ) : null}
      </main>
      <Footer />
    </>
  );
}
