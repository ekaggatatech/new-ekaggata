import { CrystalArt } from "../components/Visuals";
import { caseStudies, insights } from "../content";

export function Insights() {
  return (
    <>
      <section className="section band" id="work" aria-labelledby="work-title">
        <div className="wrap">
          <div className="reveal">
            <p className="eyebrow">Client experience</p>
            <h2 id="work-title">Delivering Technology. Enabling Transformation.</h2>
            <p className="lede">Selected engagement areas. Detailed client stories will be published following approval.</p>
          </div>
          <div className="case-grid">
            {caseStudies.map((item) => (
              <article className="case-card reveal" key={item.index}>
                <p className="eyebrow">Case study / {item.index}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <p className="soon">Client story · coming soon</p>
                <p className="fine">Placeholder · client, scope and outcomes to be confirmed.</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section" id="insights" aria-labelledby="insights-title">
        <div className="wrap">
          <div className="reveal">
            <p className="eyebrow">Insights & thought leadership</p>
            <h2 id="insights-title">Perspectives on Markets, Technology & AI</h2>
          </div>
          <div className="insight-grid">
            {insights.map((item) => (
              <article className="insight-card reveal" key={item.title}>
                <CrystalArt variant={item.variant} />
                <div className="pad">
                  <p className="eyebrow">{item.kicker}</p>
                  <h3>{item.title}</h3>
                  <a className="soon" href="#/insights">Read More →</a>
                  <p className="fine">Editorial concept · not yet published</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
