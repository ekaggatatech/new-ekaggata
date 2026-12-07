import { stitchCapabilities } from "../content";

function capCardClass(tone: "default" | "navy" | "teal") {
  if (tone === "teal") return "cap-card reveal teal";
  return "cap-card reveal";
}

function capIconClass(tone: "default" | "navy" | "teal") {
  if (tone === "navy") return "cap-icon navy";
  if (tone === "teal") return "cap-icon teal";
  return "cap-icon";
}

function indexEyebrowClass(tone: "default" | "navy" | "teal") {
  if (tone === "teal") return "eyebrow mono teal";
  return "eyebrow mono";
}

export function Capabilities() {
  return (
    <section className="section band" id="capabilities" aria-labelledby="capabilities-title">
      <div className="wrap">
        <div className="section-head reveal">
          <p className="eyebrow mono">What We Do</p>
          <h2 id="capabilities-title">Four Capabilities. One Technology Partner.</h2>
          <p className="lede">
            Combining specialist technology expertise, intelligent engineering, financial domain knowledge and product
            innovation to solve complex enterprise challenges.
          </p>
        </div>
        <div className="cap-grid">
          {stitchCapabilities.map((cap) => (
            <article className={capCardClass(cap.tone)} key={cap.title}>
              <div>
                <div className="cap-card-top">
                  <span className={indexEyebrowClass(cap.tone)}>{cap.index}</span>
                  <span className={capIconClass(cap.tone)} aria-hidden="true">
                    {cap.icon}
                  </span>
                </div>
                <h3>{cap.title}</h3>
                <p>{cap.text}</p>
                <div className="cap-tags">
                  {cap.tags.map((tag) => (
                    <span className={tag === "HourMaker" ? "tag accent" : "tag"} key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <footer>
                <a href={cap.href}>{cap.cta}</a>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}