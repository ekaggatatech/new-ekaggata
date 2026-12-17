import { homeCaseStudies } from "../content";

export function Insights() {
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
        <div className="case-grid">
          {homeCaseStudies.map((item) => {
            const body = (
              <>
                <div className="home-case-art">
                  <img src={item.image} alt={item.alt} loading="lazy" />
                </div>
                <div className="home-case-body">
                  <div className="home-case-meta">
                    <span className="eyebrow mono">{item.domain}</span>
                    <span className="pill">{"pill" in item && item.pill ? item.pill : "Placeholder Case Study"}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  {"href" in item && item.href ? <span className="text-link">Read case study →</span> : null}
                </div>
              </>
            );

            return "href" in item && item.href ? (
              <a className="home-case reveal" href={item.href} key={item.title}>
                {body}
              </a>
            ) : (
              <article className="home-case reveal" key={item.title}>
                {body}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}