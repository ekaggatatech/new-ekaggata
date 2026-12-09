import { useState } from "react";
import { lifecycle } from "../content";

export function Services() {
  const [active, setActive] = useState(lifecycle[0].id);
  const current = lifecycle.find((item) => item.id === active) ?? lifecycle[0];

  return (
    <section className="section" id="markets" aria-labelledby="markets-title">
      <div className="wrap">
        <div className="section-head reveal">
          <p className="eyebrow mono">Capital Markets Expertise</p>
          <h2 id="markets-title">Deep Financial Services Knowledge</h2>
          <p className="lede">
            From the first decision to the final reconciliation, we understand the systems, processes and controls that
            connect your trade lifecycle.
          </p>
        </div>
        <div className="tech-tablist reveal" role="tablist" aria-label="Trade lifecycle">
          {lifecycle.map((item) => (
            <button
              key={item.id}
              className={item.id === active ? "tech-tab active" : "tech-tab"}
              type="button"
              role="tab"
              aria-selected={item.id === active}
              onClick={() => setActive(item.id)}
            >
              {item.index} · {item.title}
            </button>
          ))}
        </div>
        <div className="lifecycle-panel reveal" key={current.id} role="tabpanel">
          <div>
            <p className="eyebrow mono">
              {current.index} / {current.title}
            </p>
            <h3>{current.heading}</h3>
            <p>{current.text}</p>
          </div>
          {current.platforms.length > 0 ? (
            <div className="lifecycle-platforms">
              {current.platforms.map((platform) => (
                <span className="tag" key={platform}>
                  {platform}
                </span>
              ))}
            </div>
          ) : null}
        </div>
        <p className="disclaimer reveal">
          Platform experience shown for context; no certification or partnership is implied.
        </p>
      </div>
    </section>
  );
}
