import { mastBomCaseStudy } from "../content";
import { ContactBand } from "../sections/ContactBand";

export function CaseStudyPage() {
  const study = mastBomCaseStudy;

  return (
    <>
      <section className="page-hero" aria-labelledby="case-study-title">
        <div className="hero-bg" aria-hidden="true">
          <img src={study.image} alt="" />
        </div>
        <div className="wrap">
          <p className="crumb">
            <a href="#/insights">Home / Insights</a> / Case study
          </p>
          <p className="eyebrow light">{study.kicker}</p>
          <h1 id="case-study-title">{study.title}</h1>
          <p>{study.lede}</p>
        </div>
      </section>

      <section className="section" aria-labelledby="case-overview-title">
        <div className="wrap intro-grid">
          <div className="intro-frame reveal">
            <img src={study.image} alt={study.alt} />
          </div>
          <div className="intro-copy reveal">
            <p className="eyebrow mono">Project overview</p>
            <h2 id="case-overview-title">From manual mast engineering to a rule-driven configurator.</h2>
            <p>
              <strong>Client:</strong> {study.client}
            </p>
            {study.overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section band" aria-labelledby="case-challenge-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">The challenge</p>
            <h2 id="case-challenge-title">Manual calculations slowed design, BOM and costing work.</h2>
          </div>
          <div className="case-study-grid">
            {study.challenges.map((item) => (
              <article className="case-study-card reveal" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="case-solution-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">The solution</p>
            <h2 id="case-solution-title">A centralised configurator from customer inputs to quotation.</h2>
            <p className="lede">
              The application converts customer requirements into engineering calculations, structured BOMs and cost
              estimates.
            </p>
          </div>
          <div className="case-study-grid">
            {study.capabilities.map((item, index) => (
              <article className="case-study-card reveal" key={item.title}>
                <p className="eyebrow mono">{String(index + 1).padStart(2, "0")}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section band" aria-labelledby="case-stack-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">Technology stack</p>
            <h2 id="case-stack-title">Python application with structured engineering data.</h2>
          </div>
          <div className="case-study-table reveal">
            <table>
              <thead>
                <tr>
                  <th>Layer</th>
                  <th>Technology</th>
                </tr>
              </thead>
              <tbody>
                {study.stack.map((row) => (
                  <tr key={row.layer}>
                    <td>{row.layer}</td>
                    <td>{row.technology}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="case-impact-title">
        <div className="wrap case-study-split">
          <div className="reveal">
            <p className="eyebrow mono">Business impact</p>
            <h2 id="case-impact-title">Expected outcomes from a repeatable engineering workflow.</h2>
            <ul className="case-study-list">
              {study.impact.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="reveal">
            <p className="eyebrow mono">Roadmap</p>
            <h2>Beyond pneumatic masts.</h2>
            <p>
              The solution is being designed as a reusable engineering automation framework that can extend to additional
              product categories.
            </p>
            <div className="case-study-roadmap">
              {study.roadmap.map((item) => (
                <article key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
