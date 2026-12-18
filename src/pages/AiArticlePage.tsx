import { enterpriseAiArticle as a } from "../aiArticle";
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

export function AiArticlePage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="ai-article-title">
        <div className="hero-bg" aria-hidden="true">
          <img src={a.image} alt="" />
        </div>
        <div className="wrap">
          <p className="crumb">
            <a href="#/insights">Home / Insights</a> / Article
          </p>
          <p className="eyebrow light">{a.kicker}</p>
          <h1 id="ai-article-title">{a.title}</h1>
          <p>{a.lede}</p>
          <p className="fine">
            {a.author} · {a.date}
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="ai-intro-title">
        <div className="wrap article-intro">
          <div className="reveal">
            <p className="eyebrow mono">Perspective</p>
            <h2 id="ai-intro-title">Beyond chatbots: governed AI across the bank.</h2>
          </div>
          <div>
            <Prose items={a.intro.paragraphs} />
          </div>
        </div>
      </section>

      <section className="section band" aria-labelledby="ai-enterprise-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">Enterprise intelligence</p>
            <h2 id="ai-enterprise-title">{a.enterprise.title}</h2>
            <p className="lede">{a.enterprise.before}</p>
          </div>
          <Tags items={a.enterprise.technologies} />
          <p className="wp-prose reveal">{a.enterprise.after}</p>
        </div>
      </section>

      <section className="section" aria-labelledby="ai-applications-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">Applications</p>
            <h2 id="ai-applications-title">{a.applications.title}</h2>
          </div>
          <div className="case-study-grid">
            {a.applications.items.map((item, index) => (
              <article className="case-study-card reveal" key={item.title}>
                <p className="eyebrow mono">{String(index + 1).padStart(2, "0")}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section band" aria-labelledby="ai-products-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">Products</p>
            <h2 id="ai-products-title">{a.products.title}</h2>
            <p className="lede">{a.products.lede}</p>
          </div>
          <div className="case-study-table wp-table reveal">
            <table>
              <thead>
                <tr>
                  {a.products.head.map((cell) => (
                    <th key={cell}>{cell}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {a.products.rows.map(([product, use]) => (
                  <tr key={product}>
                    <td className="wp-key">{product}</td>
                    <td>{use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="wp-columns" style={{ marginTop: 28 }}>
            <Prose items={a.products.paragraphs} />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="ai-agentic-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">Agentic AI</p>
            <h2 id="ai-agentic-title">{a.agentic.title}</h2>
            <p className="lede">{a.agentic.lede}</p>
          </div>
          <h3 className="wp-subhead reveal">{a.agentic.exampleTitle}</h3>
          <ol className="article-flow">
            {a.agentic.steps.map((step, index) => (
              <li className="reveal" key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
          <p className="wp-prose reveal">{a.agentic.after}</p>
        </div>
      </section>

      <section className="section band" aria-labelledby="ai-ecosystem-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">Ecosystem</p>
            <h2 id="ai-ecosystem-title">{a.ecosystem.title}</h2>
          </div>
          <div className="case-study-grid">
            {a.ecosystem.functions.map((fn) => (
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
          <div className="article-model reveal" style={{ marginBottom: 0 }}>
            <h3>{a.ecosystem.infraTitle}</h3>
            <ul className="article-model-wrap">
              {a.ecosystem.infraItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="ai-benefits-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">Benefits</p>
            <h2 id="ai-benefits-title">{a.benefits.title}</h2>
          </div>
          <div className="case-study-grid">
            {a.benefits.items.map((item) => (
              <article className="case-study-card reveal" key={item.label}>
                <h3>{item.label}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <p className="wp-prose reveal" style={{ marginTop: 24 }}>
            {a.benefits.note}
          </p>
        </div>
      </section>

      <section className="section band" aria-labelledby="ai-governance-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">Responsible AI</p>
            <h2 id="ai-governance-title">{a.governance.title}</h2>
            <p className="lede">{a.governance.paragraphs[0]}</p>
          </div>
          <p className="wp-prose reveal">{a.governance.paragraphs[1]}</p>
          <Tags items={a.governance.items} />
          <blockquote className="wp-callout reveal">
            <span className="eyebrow mono">Supervisory obligations</span>
            {a.governance.after}
          </blockquote>
        </div>
      </section>

      <section className="section" aria-labelledby="ai-future-title">
        <div className="wrap wp-conclusion">
          <div className="reveal">
            <p className="eyebrow mono">Closing view</p>
            <h2 id="ai-future-title">{a.future.title}</h2>
          </div>
          <Prose items={a.future.paragraphs} />
          <p className="wp-tagline reveal">{a.future.closing}</p>
          <p className="fine reveal">Thought leadership by {a.author}</p>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
