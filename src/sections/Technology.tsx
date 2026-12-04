export function Technology() {
  return (
    <section className="section" id="products" aria-labelledby="products-title">
      <div className="wrap">
        <div className="reveal">
          <p className="eyebrow">Products & platforms</p>
          <h2 id="products-title">Technology We Build</h2>
          <p className="lede">Purpose-built platforms that bring people, work and documents together.</p>
        </div>
        <div className="product-grid" style={{ marginTop: 36 }}>
          <article className="product reveal">
            <div className="product-shot">
              <div className="mock-bar">
                <span>HourMaker</span>
                <span>Book a Demo</span>
              </div>
              <p className="hour">HOURMAKER</p>
              <p>Workforce and HR operations.</p>
            </div>
            <h3>HourMaker</h3>
            <p>Workforce and HR operations platform.</p>
            <p>Time tracking / Leave / Recruitment / Onboarding</p>
            <a className="btn btn-gold" href="#/products/hourmaker">
              Explore Product →
            </a>
          </article>
          <article className="product reveal">
            <div className="product-shot">
              <div className="mock-bar">
                <span>PDF Extractor</span>
                <span>Extract data</span>
              </div>
              <p>Your documents</p>
              <div className="course-list">
                <div className="course">
                  <strong>resume_001.pdf</strong>
                  <small>36 KB</small>
                </div>
                <div className="course">
                  <strong>resume_002.pdf</strong>
                  <small>37 KB</small>
                </div>
                <div className="course">
                  <strong>resume_003.pdf</strong>
                  <small>37 KB</small>
                </div>
              </div>
            </div>
            <h3>PDF Extractor</h3>
            <p>Turn a batch of PDFs into a table of the fields you name.</p>
            <p>Batch upload / Plain-language fields / CSV & XLSX</p>
            <a className="btn btn-gold" href="#/products/pdf-extractor">
              Explore Product →
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
