export function CultureBand() {
  return (
    <section className="section culture-section" id="culture" aria-labelledby="culture-title">
      <div className="wrap">
        <div className="culture-grid">
          <div className="reveal">
            <p className="eyebrow mono">Life at Ekaggata</p>
            <h2 id="culture-title">Great Technology Begins With Great People.</h2>
            <p className="lede">
              At Ekaggata, we bring together passionate professionals, diverse expertise and a shared commitment to
              continuous learning, innovation and excellence.
            </p>
            <div className="culture-stat">
              <strong>100+</strong>
              <span>Technology &amp; business professionals growing across Bengaluru, Noida &amp; Brisbane.</span>
            </div>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#/careers">
                Build Your Career With Us →
              </a>
              <a className="btn btn-line-navy" href="#/life">
                Explore Life at Ekaggata →
              </a>
            </div>
          </div>
          <div className="culture-collage reveal">
            <div className="culture-tile wide">
              <img
                src="/images/home/life-at-ekaggata-1.webp"
                alt="Team collaboration at Ekaggata"
                loading="lazy"
              />
            </div>
            <div className="culture-tile tall">
              <img
                src="/images/home/life-at-ekaggata-2.webp"
                alt="Engineers working on enterprise technology"
                loading="lazy"
              />
            </div>
            <div className="culture-tile full">
              <img
                src="/images/home/life-at-ekaggata-3.webp"
                alt="Modern workplace and team discussion"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}