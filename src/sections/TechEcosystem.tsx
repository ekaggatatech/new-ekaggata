import { useState } from "react";
import { techTabs } from "../content";

export function TechEcosystem() {
  const [activeId, setActiveId] = useState(techTabs[0].id);
  const active = techTabs.find((tab) => tab.id === activeId) ?? techTabs[0];

  return (
    <section className="section tech-ecosystem" id="technology" aria-labelledby="technology-title">
      <div className="wrap">
        <div className="section-head row reveal">
          <div>
            <p className="eyebrow mono">Technology Ecosystem</p>
            <h2 id="technology-title">Deep Expertise Across Leading Platforms &amp; Technologies</h2>
            <p className="lede">
              From specialised capital markets platforms to modern cloud-native technologies, our teams bring functional
              and technical expertise across complex enterprise environments.
            </p>
          </div>
          <span className="eyebrow mono">Technical &amp; functional delivery expertise</span>
        </div>
        <div className="reveal">
          <div className="tech-tablist" role="tablist" aria-label="Technology domains">
            {techTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={activeId === tab.id}
                aria-controls={`panel-${tab.id}`}
                className={activeId === tab.id ? "tech-tab active" : "tech-tab"}
                onClick={() => setActiveId(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div
            role="tabpanel"
            id={`panel-${active.id}`}
            aria-labelledby={`tab-${active.id}`}
            className={`tech-panel-grid ${active.cols}`}
          >
            {active.items.map((item) => (
              <div className="tech-tile" key={item.title}>
                <p className="eyebrow mono">{item.eyebrow}</p>
                <strong>{item.title}</strong>
                {item.text ? <p>{item.text}</p> : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}