import { connectedCapitalMarketsWhitepaper as wp } from "../whitepaper";
import { ContactBand } from "../sections/ContactBand";

function DocTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="case-study-table wp-table reveal">
      <table>
        <thead>
          <tr>
            {head.map((cell) => (
              <th key={cell}>{cell}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, index) => (
                <td key={cell} className={index === 0 ? "wp-key" : undefined}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function WhitepaperPage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="whitepaper-title">
        <div className="hero-bg" aria-hidden="true">
          <img src={wp.image} alt="" />
        </div>
        <div className="wrap">
          <p className="crumb">
            <a href="#/insights">Home / Insights</a> / Whitepaper
          </p>
          <p className="eyebrow light">{wp.kicker}</p>
          <h1 id="whitepaper-title">{wp.title}</h1>
          <p>{wp.lede}</p>
          <p className="fine">
            {wp.author} · {wp.date}
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="wp-summary-title">
        <div className="wrap wp-layout">
          <div className="reveal">
            <p className="eyebrow mono">Executive summary</p>
            <h2 id="wp-summary-title">Connect the lifecycle. Keep the controls.</h2>
            {wp.summary.paragraphs.map((paragraph) => (
              <p className="wp-prose" key={paragraph}>
                {paragraph}
              </p>
            ))}
            <blockquote className="wp-callout">
              <span className="eyebrow mono">Core proposition</span>
              {wp.summary.proposition}
            </blockquote>
          </div>
          <aside className="wp-aside reveal">
            <h3>{wp.summary.deliversTitle}</h3>
            <ul className="case-study-list">
              {wp.summary.delivers.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <dl className="wp-facts">
              <dt>Audience</dt>
              <dd>{wp.summary.audience}</dd>
              <dt>Scope</dt>
              <dd>{wp.summary.scope}</dd>
            </dl>
          </aside>
        </div>
      </section>

      <section className="section band" aria-labelledby="wp-context-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">{wp.context.eyebrow}</p>
            <h2 id="wp-context-title">{wp.context.title}</h2>
          </div>
          <div className="wp-columns">
            {wp.context.paragraphs.map((paragraph) => (
              <p className="wp-prose reveal" key={paragraph}>
                {paragraph}
              </p>
            ))}
          </div>
          <h3 className="wp-subhead reveal">{wp.context.subtitle}</h3>
          <p className="wp-prose reveal">{wp.context.subtext}</p>
          <div className="wp-compare reveal">
            <div className="wp-compare-head">
              <span>Fragmented model</span>
              <span>Connected model</span>
            </div>
            {wp.context.comparison.map(([before, after]) => (
              <div className="wp-compare-row" key={before}>
                <span>{before}</span>
                <span>{after}</span>
              </div>
            ))}
          </div>
          <h3 className="wp-subhead reveal">{wp.context.principlesTitle}</h3>
          <div className="case-study-grid wp-grid-4">
            {wp.context.principles.map((item, index) => (
              <article className="case-study-card reveal" key={item.title}>
                <p className="eyebrow mono">{String(index + 1).padStart(2, "0")}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="wp-architecture-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">{wp.architecture.eyebrow}</p>
            <h2 id="wp-architecture-title">{wp.architecture.title}</h2>
            <p className="lede">{wp.architecture.lede}</p>
          </div>
          <figure className="wp-figure reveal">
            <div className="wp-stack">
              <div className="wp-layers">
                {wp.architecture.layers.map((layer) => (
                  <div className="wp-layer" key={layer.title}>
                    <span className="wp-layer-index">{layer.index}</span>
                    <div>
                      <h3>{layer.title}</h3>
                      <p>{layer.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="wp-layer wp-control">
                <span className="wp-layer-index">{wp.architecture.controlPlane.index}</span>
                <div>
                  <h3>{wp.architecture.controlPlane.title}</h3>
                  <ul>
                    {wp.architecture.controlPlane.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <figcaption>{wp.architecture.figure}</figcaption>
          </figure>
          <div className="wp-split">
            <div className="reveal">
              <h3 className="wp-subhead">{wp.architecture.ecosystemTitle}</h3>
              <p className="wp-prose">{wp.architecture.ecosystem}</p>
            </div>
            <div className="reveal">
              <h3 className="wp-subhead">{wp.architecture.boundariesTitle}</h3>
              <ul className="case-study-list">
                {wp.architecture.boundaries.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section band" aria-labelledby="wp-integration-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">{wp.integration.eyebrow}</p>
            <h2 id="wp-integration-title">{wp.integration.title}</h2>
            <p className="lede">{wp.integration.lede}</p>
          </div>
          <h3 className="wp-subhead reveal">{wp.integration.contractsTitle}</h3>
          <p className="wp-prose reveal">{wp.integration.contractsText}</p>
          <DocTable head={wp.integration.standardsHead} rows={wp.integration.standards} />
          <h3 className="wp-subhead reveal">{wp.integration.patternsTitle}</h3>
          <div className="case-study-grid">
            {wp.integration.patterns.map((item, index) => (
              <article className="case-study-card reveal" key={item.title}>
                <p className="eyebrow mono">{String(index + 1).padStart(2, "0")}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <p className="wp-prose reveal">{wp.integration.eventContract}</p>
        </div>
      </section>

      <section className="section" aria-labelledby="wp-lifecycle-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">{wp.lifecycle.eyebrow}</p>
            <h2 id="wp-lifecycle-title">{wp.lifecycle.title}</h2>
            <p className="lede">{wp.lifecycle.lede}</p>
          </div>
          <DocTable head={wp.lifecycle.head} rows={wp.lifecycle.stages} />
          <div className="wp-split">
            <div className="reveal">
              <h3 className="wp-subhead">{wp.lifecycle.exceptionTitle}</h3>
              <p className="wp-prose">{wp.lifecycle.exception}</p>
            </div>
            <blockquote className="wp-callout reveal">
              <span className="eyebrow mono">Control outcome</span>
              {wp.lifecycle.controlOutcome}
            </blockquote>
          </div>
        </div>
      </section>

      <section className="section band" aria-labelledby="wp-resilience-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">{wp.resilience.eyebrow}</p>
            <h2 id="wp-resilience-title">{wp.resilience.title}</h2>
          </div>
          <div className="wp-columns">
            {wp.resilience.paragraphs.map((paragraph) => (
              <p className="wp-prose reveal" key={paragraph}>
                {paragraph}
              </p>
            ))}
          </div>
          <DocTable head={wp.resilience.head} rows={wp.resilience.controls} />
          <h3 className="wp-subhead reveal">{wp.resilience.failuresTitle}</h3>
          <p className="wp-prose reveal">{wp.resilience.failures}</p>
          <p className="fine reveal">{wp.resilience.note}</p>
        </div>
      </section>

      <section className="section" aria-labelledby="wp-ai-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">{wp.ai.eyebrow}</p>
            <h2 id="wp-ai-title">{wp.ai.title}</h2>
            <p className="lede">{wp.ai.lede}</p>
          </div>
          <DocTable head={wp.ai.head} rows={wp.ai.useCases} />
          <div className="wp-split">
            <div className="reveal">
              <h3 className="wp-subhead">{wp.ai.gatesTitle}</h3>
              <p className="wp-prose">{wp.ai.gatesText}</p>
              <ol className="wp-steps">
                {wp.ai.gates.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </div>
            <blockquote className="wp-callout reveal">
              <span className="eyebrow mono">Governance principle</span>
              {wp.ai.callout}
            </blockquote>
          </div>
        </div>
      </section>

      <section className="section band" aria-labelledby="wp-roadmap-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">{wp.roadmap.eyebrow}</p>
            <h2 id="wp-roadmap-title">{wp.roadmap.title}</h2>
            <p className="lede">{wp.roadmap.lede}</p>
          </div>
          <div className="wp-phases">
            {wp.roadmap.phases.map((phase) => (
              <article className="wp-phase reveal" key={phase.title}>
                <span className="wp-phase-index">{phase.index}</span>
                <h3>{phase.title}</h3>
                <p>{phase.text}</p>
                <p className="wp-gate">
                  <strong>Gate:</strong> {phase.gate}
                </p>
              </article>
            ))}
          </div>
          <div className="wp-split">
            <div className="reveal">
              <h3 className="wp-subhead">{wp.roadmap.operatingModelTitle}</h3>
              <p className="wp-prose">{wp.roadmap.operatingModel}</p>
            </div>
            <div className="reveal">
              <h3 className="wp-subhead">{wp.roadmap.maturityTitle}</h3>
              <p className="wp-prose">{wp.roadmap.maturity}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="wp-value-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">{wp.value.eyebrow}</p>
            <h2 id="wp-value-title">{wp.value.title}</h2>
            <p className="lede">{wp.value.lede}</p>
          </div>
          <DocTable head={wp.value.head} rows={wp.value.measures} />
          <h3 className="wp-subhead reveal">{wp.value.checklistTitle}</h3>
          <ul className="case-study-list reveal">
            {wp.value.checklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section band" aria-labelledby="wp-conclusion-title">
        <div className="wrap wp-conclusion">
          <div className="reveal">
            <p className="eyebrow mono">Closing view</p>
            <h2 id="wp-conclusion-title">{wp.conclusion.title}</h2>
            {wp.conclusion.paragraphs.map((paragraph) => (
              <p className="wp-prose" key={paragraph}>
                {paragraph}
              </p>
            ))}
            <p className="wp-tagline">{wp.conclusion.tagline}</p>
            <p className="fine">Developed by {wp.author}</p>
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
