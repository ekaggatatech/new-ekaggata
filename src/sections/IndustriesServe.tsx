import { homeIndustries } from "../content";

export function IndustriesServe() {
  return (
    <section className="section" id="industries" aria-labelledby="industries-title">
      <div className="wrap">
        <div className="section-head reveal">
          <p className="eyebrow mono">Industry Expertise</p>
          <h2 id="industries-title">Deep Expertise. Meaningful Industry Impact.</h2>
        </div>
        <div className="industries-grid">
          {homeIndustries.map((industry) => (
            <a className="industry-tile reveal" href={industry.href} key={industry.title}>
              <div className="industry-tile-art">
                <img src={industry.image} alt={industry.alt} loading="lazy" />
              </div>
              <div className="industry-tile-body">
                <h3>{industry.title}</h3>
                <p>{industry.text}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}