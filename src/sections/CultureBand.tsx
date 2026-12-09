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
          <div className="culture-collage reveal">
            <div className="culture-tile wide">
              <img
                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=900"
                alt="Team collaboration at Ekaggata"
                loading="lazy"
              />
            </div>
            <div className="culture-tile tall">
              <img
                src="https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Engineers working on enterprise technology"
                loading="lazy"
              />
            </div>
            <div className="culture-tile full">
              <img
                src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=1200"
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