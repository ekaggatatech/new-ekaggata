import { pillars } from "../content";

const icons = ["↗", "▣", "✦", "</>", "▤", "☺"];

export function Capabilities() {
  return (
    <section className="section band" id="capabilities" aria-labelledby="capabilities-title">
      <div className="wrap">
        <div className="reveal">
          <p className="eyebrow">Six connected capabilities</p>
          <h2 id="capabilities-title">Deep domain. Broad capability.</h2>
          <p className="lede">
            Capital markets and investment banking at our core. Enterprise technology expertise to take you further.
          </p>
        </div>
        <div className="card-grid">
          {pillars.map((pillar, index) => (
            <article className="pillar reveal" key={pillar.title}>
              <div className="pillar-top">
                <span aria-hidden="true">{icons[index]}</span>
                <span>{pillar.index}</span>
              </div>
              <h3>{pillar.title}</h3>
              <p>{pillar.text}</p>
              <a className="more" href={pillar.href}>
                Learn More →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
