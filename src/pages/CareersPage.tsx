const interests = [
  { title: "Capital markets", href: "#/industries" },
  { title: "Enterprise engineering", href: "#/services" },
  { title: "AI", href: "#/ai" },
];

export function CareersPage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="careers-page-title">
        <div className="wrap">
          <p className="crumb">Home / Careers</p>
          <p className="eyebrow light">Careers at Ekaggata</p>
          <h1 id="careers-page-title">
            Bring your expertise.
            <br />
            Build what comes next.
          </h1>
          <p>
            Interested in capital markets, enterprise engineering or AI? Start a conversation about future opportunities
            with Ekaggata.
          </p>
          <a className="btn btn-blue" href="#/contact">
            Explore Career Opportunities →
          </a>
          <p className="fine">
            Current vacancies and application details to be confirmed. No open roles are implied.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="careers-interests">
        <div className="wrap">
          <div className="reveal">
            <p className="eyebrow">Careers at Ekaggata</p>
            <h2 id="careers-interests">Interested in capital markets, enterprise engineering or AI?</h2>
          </div>
          <div className="approach-grid">
            {interests.map((item) => (
              <a className="approach-card reveal" href={item.href} key={item.title}>
                <h3>{item.title}</h3>
                <span>Explore →</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
