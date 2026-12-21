const ibPoints = [
  "Capital Markets",
  "Trade Lifecycle Operations",
  "Trade Settlement & Reconciliation",
  "Risk Management",
  "Client Lifecycle Management",
  "Financial Platform Consulting",
  "Reference Data Operations",
  "Regulatory Reporting",
];

const lifeSteps = [
  { index: "01", title: "Trade Capture" },
  { index: "02", title: "Trade Validation" },
  { index: "03", title: "Confirmation" },
  { index: "04", title: "Settlement" },
  { index: "05", title: "Reconciliation" },
  { index: "06", title: "Reporting" },
];

export function InvestmentBanking() {
  return (
    <section className="section ib-section" id="investment-banking" aria-labelledby="ib-title">
      <div className="wrap">
        <div className="ib-grid reveal">
          <div>
            <p className="eyebrow teal">Financial Services Expertise</p>
            <h2 id="ib-title">Built on Deep Financial Services Expertise.</h2>
            <p className="lede">
              We bring together technology, functional knowledge and operational expertise to support the complex needs
              of investment banks, financial institutions and capital markets businesses.
            </p>
            <ul className="ib-points">
              {ibPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <a className="btn btn-teal" href="#contact">
              Explore Financial Services Expertise →
            </a>
          </div>
          <div className="ib-photo">
            <img
              src="/images/home/financial-services-expertise.webp"
              alt="Financial services expertise across capital markets, risk, settlement and reporting"
              loading="lazy"
            />
          </div>
        </div>
        <div className="lifecycle-strip reveal">
          <div className="lifecycle-strip-head">
            <span className="eyebrow teal">End-to-End Trade Lifecycle Coverage</span>
            <span>Front-to-Back Operational Precision</span>
          </div>
          <div className="life-steps">
            {lifeSteps.map((step) => (
              <div className="life-step" key={step.index}>
                <span>{step.index}</span>
                <strong>{step.title}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}