import { useState } from "react";
import { lifecycle } from "../content";

export function Services() {
  const [active, setActive] = useState(lifecycle[0].id);
  const current = lifecycle.find((item) => item.id === active) ?? lifecycle[0];

  return (
    <section className="section" id="markets" aria-labelledby="markets-title">
      <div className="wrap">
        <div className="reveal">
          <p className="eyebrow">Capital markets expertise</p>
          <h2 id="markets-title">Deep Financial Services Knowledge</h2>
          <p className="lede">
            From the first decision to the final reconciliation, we understand the systems, processes and controls that
            connect your trade lifecycle.
          </p>
        </div>
        <div className="tabs reveal" role="tablist" aria-label="Trade lifecycle">
          {lifecycle.map((item) => (
            <button
              key={item.id}
              className={item.id === active ? "tab active" : "tab"}
              type="button"
              role="tab"
              aria-selected={item.id === active}
              onClick={() => setActive(item.id)}
            >
              <small>
                {item.index} →
              </small>
              <strong>{item.title}</strong>
              <span>{item.summary}</span>
            </button>
          ))}
        </div>
        <div className="panel reveal" key={current.id} role="tabpanel">
          <div>
            <p className="eyebrow">{current.index} / {current.title}</p>
            <h3>{current.heading}</h3>
            <p>{current.text}</p>
          </div>
          {current.platforms.length > 0 ? (
            <div className="platforms">
              {current.platforms.map((platform) => (
                <p key={platform}>{platform}</p>
              ))}
            </div>
          ) : null}
        </div>
        <p className="disclaimer reveal">Platform experience shown for context; no certification or partnership is implied.</p>
      </div>
    </section>
  );
}
