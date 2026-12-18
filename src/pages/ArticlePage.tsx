import { frontToBackArticle as a } from "../article";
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

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="article-tags reveal">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function ArticlePage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="article-title">
        <div className="hero-bg" aria-hidden="true">
          <img src={a.image} alt="" />
        </div>
        <div className="wrap">
          <p className="crumb">
            <a href="#/insights">Home / Insights</a> / Industry perspective
          </p>
          <p className="eyebrow light">{a.kicker}</p>
          <h1 id="article-title">{a.title}</h1>
          <p>{a.lede}</p>
          <p className="fine">
            {a.author} · {a.date}
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="article-intro-title">
        <div className="wrap article-intro">
          <div className="reveal">
            <p className="eyebrow mono">Perspective</p>
            <h2 id="article-intro-title">Operations is becoming part of the business strategy.</h2>
          </div>
          <div>
            <Prose items={a.intro} />
          </div>
        </div>
      </section>

      <section className="section band" aria-labelledby="article-silos-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">Operating model</p>
            <h2 id="article-silos-title">{a.silos.title}</h2>
            <p className="lede">{a.silos.lede}</p>
          </div>
          <div className="case-study-grid">
            {a.silos.functions.map((fn) => (
              <article className="case-study-card reveal" key={fn.title}>
                <h3>{fn.title}</h3>
                <ul className="case-study-list">
                  {fn.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="article-model reveal">
            <h3>{a.silos.modelTitle}</h3>
            <ul>
              {a.silos.modelItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="wp-columns">
            <Prose items={a.silos.paragraphs} />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="article-exceptions-title">
        <div className="wrap article-intro">
          <div className="reveal">
            <p className="eyebrow mono">Automation</p>
            <h2 id="article-exceptions-title">{a.exceptions.title}</h2>
          </div>
          <div>
            <Prose items={a.exceptions.paragraphs} />
          </div>
        </div>
      </section>

      <section className="section band" aria-labelledby="article-settlement-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">Settlement</p>
            <h2 id="article-settlement-title">{a.settlement.title}</h2>
          </div>
          <div className="wp-split">
            <div>
              <Prose items={a.settlement.paragraphs} />
            </div>
            <figure className="article-stat reveal">
              <figcaption>{a.settlement.statTitle}</figcaption>
              {a.settlement.stats.map((stat) => (
                <div className="article-bar" key={stat.label}>
                  <span className="article-bar-label">{stat.label}</span>
                  <span className="article-bar-track">
                    <span className="article-bar-fill" style={{ width: `${stat.value}%` }} />
                  </span>
                  <strong>{stat.value}%</strong>
                </div>
              ))}
              <p className="fine">{a.settlement.source}</p>
            </figure>
          </div>
          <p className="wp-prose reveal">{a.settlement.after}</p>
        </div>
      </section>

      <section className="section" aria-labelledby="article-ai-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">Artificial intelligence</p>
            <h2 id="article-ai-title">{a.ai.title}</h2>
            <p className="lede">{a.ai.lede}</p>
          </div>
          <Tags items={a.ai.applications} />
          <Prose items={a.ai.paragraphs} />
          <blockquote className="wp-callout reveal">
            <span className="eyebrow mono">Design principle</span>
            {a.ai.callout}
          </blockquote>
        </div>
      </section>

      <section className="section band" aria-labelledby="article-data-title">
        <div className="wrap article-intro">
          <div className="reveal">
            <p className="eyebrow mono">Data</p>
            <h2 id="article-data-title">{a.data.title}</h2>
          </div>
          <div>
            <Prose items={a.data.paragraphs} />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="article-partner-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">Strategic role</p>
            <h2 id="article-partner-title">{a.partner.title}</h2>
            <p className="lede">{a.partner.lede}</p>
          </div>
          <Tags items={a.partner.contributions} />
          <div className="wp-columns">
            <Prose items={a.partner.paragraphs} />
          </div>
        </div>
      </section>

      <section className="section band" aria-labelledby="article-compare-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">Comparison</p>
            <h2 id="article-compare-title">{a.comparison.title}</h2>
          </div>
          <div className="wp-compare reveal">
            <div className="wp-compare-head">
              {a.comparison.head.map((cell) => (
                <span key={cell}>{cell}</span>
              ))}
            </div>
            {a.comparison.rows.map(([before, after]) => (
              <div className="wp-compare-row" key={before}>
                <span>{before}</span>
                <span>{after}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="article-skills-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">People</p>
            <h2 id="article-skills-title">{a.skills.title}</h2>
          </div>
          <Prose items={a.skills.paragraphs} />
          <Tags items={a.skills.items} />
          <p className="wp-prose reveal">{a.skills.after}</p>
        </div>
      </section>

      <section className="section band" aria-labelledby="article-resilience-title">
        <div className="wrap article-intro">
          <div className="reveal">
            <p className="eyebrow mono">Resilience</p>
            <h2 id="article-resilience-title">{a.resilience.title}</h2>
          </div>
          <div>
            <Prose items={a.resilience.paragraphs} />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="article-road-title">
        <div className="wrap wp-conclusion">
          <div className="reveal">
            <p className="eyebrow mono">Closing view</p>
            <h2 id="article-road-title">{a.road.title}</h2>
          </div>
          <Prose items={a.road.paragraphs} />
          <p className="wp-tagline reveal">{a.road.closing}</p>
          <p className="fine reveal">Thought leadership by {a.author}</p>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
