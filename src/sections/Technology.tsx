import { courses } from "../content";

export function Technology() {
  return (
    <section className="section" id="products" aria-labelledby="products-title">
      <div className="wrap">
        <div className="reveal">
          <p className="eyebrow">Products & platforms</p>
          <h2 id="products-title">Technology We Build</h2>
          <p className="lede">Purpose-built platforms that bring people, work and learning together.</p>
        </div>
        <div className="product-grid" style={{ marginTop: 36 }}>
          <article className="product reveal">
            <div className="product-shot">
              <div className="mock-bar">
                <span>HourMaker</span>
                <span>Book a Demo</span>
              </div>
              <p className="hour">HOURMAKER</p>
              <p>Workforce management, simplified.</p>
            </div>
            <h3>HourMaker</h3>
            <p>Workforce & Business Management Platform.</p>
            <p>Workforce visibility / Business workflows / Team coordination</p>
            <a className="btn btn-gold" href="mailto:sales@ekaggata.com">
              Explore Product →
            </a>
          </article>
          <article className="product reveal">
            <div className="product-shot">
              <h3 style={{ marginTop: 0 }}>Ekaway</h3>
              <p>Available courses</p>
              <div className="course-list">
                {courses.map((course) => (
                  <div className="course" key={course}>
                    <strong>{course}</strong>
                    <small>Teacher: Ekaggata Technologies</small>
                  </div>
                ))}
              </div>
            </div>
            <h3>Ekaway</h3>
            <p>Learning & Development Platform.</p>
            <p>Learning pathways / Knowledge access / Skills development</p>
            <a className="btn btn-gold" href="mailto:sales@ekaggata.com">
              Explore Product →
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
