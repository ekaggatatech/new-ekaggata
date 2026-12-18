import { ibImplementationCaseStudy as study } from "../implementationCaseStudy";
import { ContactBand } from "../sections/ContactBand";

export function ImplementationCaseStudyPage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="impl-title">
        <div className="hero-bg" aria-hidden="true">
          <img src={study.image} alt="" />
        </div>
        <div className="wrap">
          <p className="crumb">
            <a href="#/insights">Home / Insights</a> / Case study
          </p>
          <p className="eyebrow light">{study.kicker}</p>
          <h1 id="impl-title">{study.title}</h1>
          <p>
            <strong>{study.headline}.</strong> {study.lede}
          </p>
          <p className="fine">{study.confidentiality}</p>
        </div>
      </section>

      <section className="section" aria-labelledby="impl-overview-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">At a glance</p>
            <h2 id="impl-overview-title">{study.headline}.</h2>
            <p className="lede">
              <strong>Client:</strong> {study.client}
            </p>
          </div>
          <div className="cs-metrics">
            {study.metrics.map((item) => (
              <article className="cs-metric reveal" key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section band" aria-labelledby="impl-challenge-title">
        <div className="wrap case-study-split">
          <div className="reveal">
            <p className="eyebrow mono">Client challenge</p>
            <h2 id="impl-challenge-title">A niche senior team, needed fast.</h2>
            <ul className="case-study-list">
              {study.challenge.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="reveal">
            <p className="eyebrow mono">Team built for the programme</p>
            <h2>Architect, leads and senior developers.</h2>
            <div className="case-study-roadmap">
              {study.team.map((item) => (
                <article key={item.role}>
                  <h3>{item.role}</h3>
                  <p>{item.focus}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="impl-delivery-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">Ekaggata delivery model</p>
            <h2 id="impl-delivery-title">Specialist sourcing, senior validation, daily closure.</h2>
          </div>
          <div className="case-study-grid cs-grid-4">
            {study.delivery.map((item, index) => (
              <article className="case-study-card reveal" key={item.title}>
                <p className="eyebrow mono">{String(index + 1).padStart(2, "0")}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section band" aria-labelledby="impl-scope-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">Implementation scope</p>
            <h2 id="impl-scope-title">Scope covered by skill mapping.</h2>
          </div>
          <div className="case-study-table wp-table reveal">
            <table>
              <thead>
                <tr>
                  {study.scopeHead.map((cell) => (
                    <th key={cell}>{cell}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {study.scope.map(([area, detail]) => (
                  <tr key={area}>
                    <td className="wp-key">{area}</td>
                    <td>{detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="impl-timeline-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">30-day execution timeline</p>
            <h2 id="impl-timeline-title">From role calibration to onboarding readiness.</h2>
          </div>
          <ol className="cs-timeline">
            {study.timeline.map((step) => (
              <li className="reveal" key={step.days}>
                <span className="cs-days">{step.days}</span>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section band" aria-labelledby="impl-outcome-title">
        <div className="wrap case-study-split">
          <div className="reveal">
            <p className="eyebrow mono">Business outcome</p>
            <h2 id="impl-outcome-title">A hard-to-fill team, closed in one month.</h2>
            <ul className="case-study-list">
              {study.outcomes.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}:</strong> {item.text}
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal">
            <blockquote className="wp-callout">
              <span className="eyebrow mono">Why this worked</span>
              {study.whyItWorked}
            </blockquote>
            <p className="wp-prose" style={{ marginTop: 20 }}>
              {study.pattern}
            </p>
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
