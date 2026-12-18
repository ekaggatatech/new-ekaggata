import { addresses } from "../content";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap foot-grid">
        <div>
          <a className="logo" href="#top">
            <img src="/ekaggata-logo.png" alt="Ekaggata — think beyond" />
          </a>
          <p>
            Enterprise technology consulting, AI engineering, investment banking operations and SaaS products. Think
            beyond.
          </p>
          <p style={{ marginTop: 12 }}>
            <a href="https://www.ekaggata.com">www.ekaggata.com</a>
          </p>
          <p className="fine">Social profiles · URLs to be confirmed</p>
          <span className="in" aria-hidden="true">
            in
          </span>
          <div className="address">
            {addresses.map((office) => (
              <p key={office.label}>
                <strong>{office.label}</strong>
                {office.lines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </p>
            ))}
          </div>
        </div>
        <div>
          <h3>Capabilities</h3>
          <a href="#/services">Services</a>
          <a href="#/ai">AI & Automation</a>
          <a href="#/industries">Industries</a>
          <a href="#/products">Products</a>
        </div>
        <div>
          <h3>Company</h3>
          <a href="#/about">About Us</a>
          <a href="#/careers">Careers</a>
          <a href="#/life">Life at Ekaggata</a>
          <a href="#/insights">Insights</a>
          <a href="#/contact">Contact</a>
        </div>
        <div>
          <h3>Get in Touch</h3>
          <a href="#/contact">General enquiries</a>
          <a href="#/contact">Consulting enquiries</a>
          <a href="#/products/hourmaker">HourMaker demo</a>
          <a href="mailto:sales@ekaggata.com">sales@ekaggata.com</a>
        </div>
      </div>
      <div className="wrap legal">
        <p>© 2026 Ekaggata Technologies. All rights reserved.</p>
        <nav aria-label="Legal">
          <a href="#/contact">Privacy Policy</a>
          <a href="#/contact">Terms & Conditions</a>
        </nav>
      </div>
    </footer>
  );
}
