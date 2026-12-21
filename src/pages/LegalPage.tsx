import { Fragment } from "react";
import { legalEffectiveDate, privacyPolicy, termsAndConditions, type LegalBlock, type LegalDocument } from "../legal";

const documents: Record<LegalDocument["slug"], LegalDocument> = {
  privacy: privacyPolicy,
  terms: termsAndConditions,
};

const linkPattern = /(https?:\/\/[^\s)]+|[\w.+-]+@[\w-]+\.[\w.-]+|\b[a-z0-9-]+\.(?:gov\.au|com)\b)/gi;

// Turns emails and URLs inside the policy text into links.
function Linked({ text }: { text: string }) {
  const parts = text.split(linkPattern);
  return (
    <>
      {parts.map((part, index) => {
        if (index % 2 === 0) return <Fragment key={index}>{part}</Fragment>;
        if (part.includes("@")) return <a key={index} href={`mailto:${part}`}>{part}</a>;
        const href = part.startsWith("http") ? part : `https://${part}`;
        return (
          <a key={index} href={href} target="_blank" rel="noopener noreferrer">
            {part}
          </a>
        );
      })}
    </>
  );
}

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === "string") {
    return (
      <p>
        <Linked text={block} />
      </p>
    );
  }
  return (
    <ul>
      {block.items.map((item) => (
        <li key={item.text}>
          {item.label ? <strong>{item.label}: </strong> : null}
          <Linked text={item.text} />
        </li>
      ))}
    </ul>
  );
}

export function LegalPage({ slug }: { slug: LegalDocument["slug"] }) {
  const doc = documents[slug];
  const other = slug === "privacy" ? documents.terms : documents.privacy;
  const [company, website, ...lead] = doc.intro;

  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <section className="page-hero" aria-labelledby="legal-title">
        <div className="hero-bg" aria-hidden="true">
          <img src="/images/hero/about-us.webp" alt="" />
        </div>
        <div className="wrap">
          <p className="crumb">Home / {doc.title}</p>
          <p className="eyebrow light">Legal</p>
          <h1 id="legal-title">{doc.title}</h1>
          <p>{company}</p>
          <p className="fine">Effective {legalEffectiveDate}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap legal-layout">
          <aside className="legal-toc" aria-label={`${doc.title} contents`}>
            <p className="eyebrow mono">Contents</p>
            <ol>
              {doc.sections.map((section, index) => (
                <li key={section.heading}>
                  <button type="button" onClick={() => jump(`${slug}-${index + 1}`)}>
                    {section.heading}
                  </button>
                </li>
              ))}
            </ol>
            <a className="legal-other" href={`#/${other.slug}`}>
              Read our {other.title} →
            </a>
          </aside>

          <article className="legal-body">
            <p className="legal-meta">
              <strong>{company}</strong>
              <br />
              <Linked text={website} />
            </p>
            {lead.map((text) => (
              <p key={text}>
                <Linked text={text} />
              </p>
            ))}
            {doc.sections.map((section, index) => (
              <section className="legal-section" id={`${slug}-${index + 1}`} key={section.heading}>
                <h2>
                  <span>{index + 1}.</span> {section.heading}
                </h2>
                {section.blocks.map((block, blockIndex) => (
                  <Block block={block} key={blockIndex} />
                ))}
              </section>
            ))}
          </article>
        </div>
      </section>
    </>
  );
}
