import { aiCapabilities } from "../content";

export function Industries({ exploreHref = "mailto:support@ekaggata.com" }: { exploreHref?: string }) {
  return (
    <section className="section band" id="ai" aria-labelledby="ai-title">
      <div className="wrap">
        <div className="section-head reveal">
          <p className="eyebrow mono">AI & Intelligent Automation</p>
          <h2 id="ai-title">From Manual Workflows to Intelligent Operations</h2>
          <p className="lede">
            Practical AI capabilities grounded in financial services context, secure data processing and enterprise
            delivery.
          </p>
        </div>
        <div className="practice-ai-grid">
          {aiCapabilities.map((item) => (
            <article className="practice-ai-card reveal" key={item.title}>
              <p className="eyebrow mono">Capability</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <footer>
                <a href={exploreHref}>Explore Capability →</a>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
