import { offices } from "../content";

export function Specialisation() {
  return (
    <section className="section ops" id="operations" aria-labelledby="operations-title">
      <div className="wrap">
        <div className="section-head reveal">
          <p className="eyebrow light">Front-to-Back Operations</p>
          <h2 id="operations-title">One Connected View of Investment Banking.</h2>
          <p className="lede">
            Bridging business functions, technology and operations across the investment banking value chain.
          </p>
        </div>
        <div className="ops-grid">
          {offices.map((office, index) => (
            <article className="ops-card reveal" key={office.title}>
              <div className="index">
                <span className="eyebrow light">0{index + 1}</span>
                <span aria-hidden="true">→</span>
              </div>
              <h3>{office.title}</h3>
              <ul>
                {office.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="ops-note reveal">Shared controls. Aligned data. Connected delivery.</p>
      </div>
    </section>
  );
}
