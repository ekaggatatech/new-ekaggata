import type { CSSProperties } from "react";
import { addresses } from "../content";

const socials = [
  {
    name: "LinkedIn",
    color: "#0A66C2",
    href: "https://www.linkedin.com/company/ekaggata-technologies",
    path: "M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z",
  },
  {
    name: "X",
    color: "#000000",
    href: "https://x.com/EkaggataTech",
    path: "M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.63 7.58H.49l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93Zm-1.29 19.5h2.04L6.48 3.24H4.3l13.31 17.41Z",
  },
  {
    name: "Facebook",
    color: "#1877F2",
    href: "https://www.facebook.com/EkaggataTechnologies",
    path: "M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.7 4.53-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07Z",
  },
  {
    name: "YouTube",
    color: "#FF0000",
    href: "https://www.youtube.com/@ekaggatadigital",
    path: "M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2C0 8.08 0 12 0 12s0 3.92.5 5.8a3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14C24 15.92 24 12 24 12s0-3.92-.5-5.8ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z",
  },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap foot-grid">
        <div>
          <a className="logo" href="#top">
            <img src="/ekaggata-logo.webp" alt="Ekaggata — think beyond" width={955} height={345} />
          </a>
          <p>
            Enterprise technology consulting, AI engineering, investment banking operations and SaaS products. Think
            beyond.
          </p>
          <p style={{ marginTop: 12 }}>
            <a href="https://www.ekaggata.com">www.ekaggata.com</a>
          </p>
          <ul className="social-links" aria-label="Ekaggata on social media">
            {socials.map((social) => (
              <li key={social.name}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ekaggata on ${social.name}`}
                  title={social.name}
                  style={{ "--brand": social.color } as CSSProperties}
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                    <path d={social.path} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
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
          <a href="mailto:support@ekaggata.com">support@ekaggata.com</a>
          <a href="tel:+919886759219">+91 98867 59219</a>
        </div>
      </div>
      <div className="wrap legal">
        <p>© 2026 Ekaggata Technologies. All rights reserved.</p>
        <nav aria-label="Legal">
          <a href="#/privacy">Privacy Policy</a>
          <a href="#/terms">Terms & Conditions</a>
        </nav>
      </div>
    </footer>
  );
}
