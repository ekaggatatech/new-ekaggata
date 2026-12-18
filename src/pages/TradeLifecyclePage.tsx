import { tradeLifecycleArticle as a } from "../tradeLifecycle";
import { ContactBand } from "../sections/ContactBand";

function Prose({ items }: { items: string[] }) {
  return (
    <>
      {items.map((text) => (
        <p className="wp-prose reveal" key={text}>
          {text}
        </p>
      ))}
    </>
  );
}

export function TradeLifecyclePage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="tl-title">
        <div className="hero-bg" aria-hidden="true">
          <img src={a.image} alt="" />
        </div>
        <div className="wrap">
          <p className="crumb">
            <a href="#/insights">Home / Insights</a> / Featured
          </p>
          <p className="eyebrow light">{a.kicker}</p>
          <h1 id="tl-title">{a.title}</h1>
          <p>{a.lede}</p>
          <p className="fine">
            {a.author} · {a.date}
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="tl-intro-title">
        <div className="wrap article-intro">
          <div className="reveal">
            <p className="eyebrow mono">Perspective</p>
            <h2 id="tl-intro-title">Every stage of a trade, connected.</h2>
          </div>
          <div>
            <Prose items={a.intro} />
          </div>
        </div>
      </section>

      {a.offices.map((office, index) => (
        <section
          className={index % 2 === 0 ? "section band" : "section"}
          aria-labelledby={`tl-office-${office.number}`}
          key={office.number}
        >
          <div className="wrap article-intro">
            <div className="reveal">
              <p className="eyebrow mono">
                {office.number} / {office.label}
              </p>
              <h2 id={`tl-office-${office.number}`}>{office.title}</h2>
            </div>
            <div>
              <Prose items={office.paragraphs} />
              <article className="case-study-card reveal" style={{ margin: "8px 0 20px" }}>
                <p className="eyebrow mono">{office.listLead}</p>
                <ul className="case-study-list" style={{ marginTop: 12 }}>
                  {office.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
              <p className="wp-prose reveal">{office.after}</p>
            </div>
          </div>
        </section>
      ))}

      <section className="section" aria-labelledby="tl-why-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">Why it matters</p>
            <h2 id="tl-why-title">{a.why.title}</h2>
            <p className="lede">{a.why.paragraphs[0]}</p>
          </div>
          <p className="wp-prose reveal">{a.why.paragraphs[1]}</p>
          <h3 className="wp-subhead reveal">{a.why.lead}</h3>
          <div className="case-study-grid">
            {a.why.benefits.map((item) => (
              <article className="case-study-card reveal" key={item.label}>
                <h3>{item.label}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section band" aria-labelledby="tl-tech-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">Technology</p>
            <h2 id="tl-tech-title">{a.technology.title}</h2>
            <p className="lede">{a.technology.lede}</p>
          </div>
          <h3 className="wp-subhead reveal">{a.technology.leadIn}</h3>
          <div className="case-study-grid">
            {a.technology.enablers.map((item, index) => (
              <article className="case-study-card reveal" key={item.label}>
                <p className="eyebrow mono">{String(index + 1).padStart(2, "0")}</p>
                <h3>{item.label}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <p className="wp-prose reveal" style={{ marginTop: 24 }}>
            {a.technology.after}
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="tl-ecosystem-title">
        <div className="wrap article-intro">
          <div className="reveal">
            <p className="eyebrow mono">The road ahead</p>
            <h2 id="tl-ecosystem-title">{a.ecosystem.title}</h2>
          </div>
          <div>
            <Prose items={a.ecosystem.paragraphs} />
          </div>
        </div>
      </section>

      <section className="section band" aria-labelledby="tl-conclusion-title">
        <div className="wrap wp-conclusion">
          <div className="reveal">
            <p className="eyebrow mono">Closing view</p>
            <h2 id="tl-conclusion-title">{a.conclusion.title}</h2>
          </div>
          <Prose items={a.conclusion.paragraphs} />
          <p className="wp-tagline reveal">{a.conclusion.closing}</p>
          <p className="fine reveal">Thought leadership by {a.author}</p>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
