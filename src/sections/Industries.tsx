import { aiCapabilities } from "../content";

export function Industries({ exploreHref = "mailto:sales@ekaggata.com" }: { exploreHref?: string }) {
  return (
    <section className="section" id="ai" aria-labelledby="ai-title">
      <div className="wrap">
        <div className="reveal">
          <p className="eyebrow">AI & intelligent automation</p>
          <h2 id="ai-title">
            From Manual Workflows
            <br />
            to Intelligent Operations
          </h2>
          <p className="lede">
            Practical AI capabilities grounded in financial services context, secure data processing and enterprise
            delivery.
          </p>
        </div>
        <div className="ai-grid">
          {aiCapabilities.map((item) => (
            <article className="ai-card reveal" key={item.title}>
              <div className="ai-icon" aria-hidden="true">
                ✦
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <a className="more" href={exploreHref}>
                Explore capability →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
