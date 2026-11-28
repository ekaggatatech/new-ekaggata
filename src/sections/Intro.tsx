import { CrystalArt } from "../components/Visuals";

export function Intro() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="wrap intro-grid">
        <div className="intro-photo reveal">
          <CrystalArt variant="burst" label="Glass towers seen from below" />
        </div>
        <div className="intro-copy reveal">
          <p className="eyebrow">Built around your business</p>
          <h2 id="about-title">
            Specialist Expertise.
            <br />
            End-to-End Delivery.
          </h2>
          <p>
            Ekaggata Technologies brings together deep capital markets knowledge and enterprise engineering to help
            financial institutions navigate complexity and build what comes next.
          </p>
          <p>
            From front-to-back investment banking operations to AI-enabled platforms, we connect domain insight,
            specialist people and disciplined delivery.
          </p>
          <a className="btn btn-gold" href="#capabilities">
            Discover Ekaggata →
          </a>
        </div>
      </div>
    </section>
  );
}
