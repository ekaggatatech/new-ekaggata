export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true">
        <img
          src="https://images.pexels.com/photos/373912/pexels-photo-373912.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt=""
        />
      </div>
      <div className="hero-grid">
        <div className="hero-copy reveal">
          <p className="eyebrow light">Consulting · Engineering · Operations · Products</p>
          <h1 id="hero-title">
            Engineering Tomorrow. <span className="text-accent">Empowering Enterprises.</span>
          </h1>
          <p className="lede">
            From specialist technology consulting and AI-powered engineering to investment banking operations and
            enterprise software products, we help businesses transform, scale and innovate.
          </p>
          <div className="hero-actions">
            <a className="btn btn-blue" href="#capabilities">
              Explore Our Capabilities →
            </a>
            <a className="btn btn-line" href="#/contact">
              Partner With Us →
            </a>
          </div>
        </div>
        <div className="reveal">
          <div className="hero-matrix">
            <div className="hero-matrix-bar">
              <div>
                <span className="dot" aria-hidden="true" />
                <span className="eyebrow light">Enterprise Architecture Matrix</span>
              </div>
              <span className="hero-matrix-pill">4 PILLARS</span>
            </div>
            <svg viewBox="0 0 420 220" fill="none" aria-label="Interconnected enterprise technology architecture">
              <line x1="20" y1="110" x2="400" y2="110" stroke="#293E4F" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="210" y1="20" x2="210" y2="200" stroke="#293E4F" strokeWidth="1" strokeDasharray="4 4" />
              <path d="M90 55 L210 110 L330 55" stroke="#379DD1" strokeWidth="1.5" />
              <path d="M90 165 L210 110 L330 165" stroke="#277B7B" strokeWidth="1.5" />
              <path d="M90 55 L90 165" stroke="#364958" strokeWidth="1.5" />
              <path d="M330 55 L330 165" stroke="#364958" strokeWidth="1.5" />
              <circle cx="210" cy="110" r="34" fill="#102432" stroke="#379DD1" strokeWidth="2" />
              <circle cx="210" cy="110" r="22" fill="#1F3241" stroke="#6AB8B8" strokeWidth="1" />
              <circle cx="210" cy="110" r="6" fill="#F8DF2F" />
              <rect x="44" y="34" width="92" height="42" rx="6" fill="#102432" stroke="#379DD1" strokeWidth="1.5" />
              <text x="90" y="59" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="600">
                IT Consulting
              </text>
              <rect x="284" y="34" width="92" height="42" rx="6" fill="#102432" stroke="#379DD1" strokeWidth="1.5" />
              <text x="330" y="59" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="600">
                AI Engineering
              </text>
              <rect x="44" y="144" width="92" height="42" rx="6" fill="#102432" stroke="#277B7B" strokeWidth="1.5" />
              <text x="90" y="169" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="600">
                Capital Markets
              </text>
              <rect x="284" y="144" width="92" height="42" rx="6" fill="#102432" stroke="#F07736" strokeWidth="1.5" />
              <text x="330" y="169" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="600">
                HourMaker SaaS
              </text>
            </svg>
            <div className="hero-telemetry">
              <div>
                <span>PLATFORMS</span>
                <strong>Murex · Summit</strong>
              </div>
              <div>
                <span>DELIVERY</span>
                <strong className="accent">BLR · NOIDA</strong>
              </div>
              <div>
                <span>PRODUCT</span>
                <strong>HourMaker</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-foot reveal">
        <span>We Consult · We Engineer · We Operate · We Innovate</span>
        <a href="#trust">Scroll to explore ↓</a>
      </div>
    </section>
  );
}