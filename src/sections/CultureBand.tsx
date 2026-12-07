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
              <span>Technology &amp; business professionals growing across Bengaluru &amp; Noida.</span>
            </div>
            <a className="btn btn-primary" href="#/careers">
              Build Your Career With Us →
            </a>
          </div>
          <div className="culture-collage reveal" aria-hidden="true">
            <div className="culture-tile wide" />
            <div className="culture-tile tall" />
            <div className="culture-tile full" />
          </div>
        </div>
      </div>
    </section>
  );
}