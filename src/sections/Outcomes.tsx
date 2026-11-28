import { engineeringSteps, engineeringTags } from "../content";

export function Outcomes() {
  return (
    <section className="section band" id="engineering" aria-labelledby="engineering-title">
      <div className="wrap">
        <div className="reveal">
          <p className="eyebrow">Digital engineering & product development</p>
          <h2 id="engineering-title">Turning Ideas into Scalable Digital Products</h2>
          <p className="lede">Product thinking and engineering discipline, from initial discovery to long-term evolution.</p>
        </div>
        <div className="steps">
          {engineeringSteps.map((step, index) => (
            <div className="step reveal" key={step}>
              <div className="step-top">
                <small>0{index + 1}</small>
                <span className="line" aria-hidden="true" />
              </div>
              <strong>{step}</strong>
            </div>
          ))}
        </div>
        <div className="chips reveal">
          {engineeringTags.map((tag) => (
            <span className="chip" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
