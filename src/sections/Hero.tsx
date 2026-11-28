import { CrystalArt } from "../components/Visuals";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow light">Financial domain. Engineering precision.</p>
          <h1 id="hero-title">Engineering the Future of Financial Services & Enterprise Technology</h1>
          <p className="lede">
            Empowering financial institutions and enterprises through deep domain expertise, intelligent technology
            solutions and specialised delivery capabilities.
          </p>
          <div className="hero-actions">
            <a className="btn btn-gold" href="#capabilities">
              Explore Our Services →
            </a>
            <a className="btn btn-line" href="mailto:sales@ekaggata.com">
              Talk to Our Experts →
            </a>
          </div>
          <p className="hero-tags">
            Capital Markets &nbsp;|&nbsp; Investment Banking Operations
            <br />
            AI Solutions &nbsp;|&nbsp; Product Engineering &nbsp;|&nbsp; Consulting
          </p>
        </div>
        <div className="hero-art">
          <CrystalArt variant="city" label="City skyline and digital architecture" />
        </div>
      </div>
    </section>
  );
}
