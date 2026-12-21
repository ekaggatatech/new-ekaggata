import { useEffect, useState } from "react";
import { publishedCaseStudies, type CaseStudySummary } from "../caseStudiesData";

export function Insights() {
  // Start with the bundled list so the section never flashes empty, then use whatever the backend returns.
  const [caseStudies, setCaseStudies] = useState<CaseStudySummary[]>(publishedCaseStudies);

  useEffect(() => {
    if (!import.meta.env.DEV) return;
    const controller = new AbortController();
    fetch("/api/case-studies", { signal: controller.signal, cache: "no-store" })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error("bad response"))))
      .then((data: { caseStudies?: CaseStudySummary[] }) => {
        if (Array.isArray(data.caseStudies) && data.caseStudies.length > 0) setCaseStudies(data.caseStudies);
      })
      .catch(() => {
        // Keep the bundled list when the API is unavailable (e.g. static hosting without the API route).
      });
    return () => controller.abort();
  }, []);

  return (
    <section className="section home-insights" id="insights" aria-labelledby="insights-title">
      <div className="wrap">
        <div className="section-head row reveal">
          <div>
            <p className="eyebrow mono">Our Impact</p>
            <h2 id="insights-title">Turning Expertise Into Business Outcomes.</h2>
          </div>
          <a className="btn btn-ghost" href="#/insights">
            View All Case Studies →
          </a>
        </div>
        <div className={caseStudies.length === 2 ? "case-grid case-grid-two" : "case-grid"}>
          {caseStudies.map((item) => (
            <a className="home-case reveal" href={item.href} key={item.href}>
              <div className="home-case-art">
                <img src={item.image} alt={item.alt} loading="lazy" />
              </div>
              <div className="home-case-body">
                <div className="home-case-meta">
                  <span className="eyebrow mono">{item.domain}</span>
                  <span className="pill">{item.pill}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="text-link">Read case study →</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
