import { certifications } from "../content";

type CertificationsProps = {
  tone?: "default" | "band";
};

export function Certifications({ tone = "default" }: CertificationsProps) {
  return (
    <section
      className={tone === "band" ? "section certifications band" : "section certifications"}
      id="certifications"
      aria-labelledby="certifications-title"
    >
      <div className="wrap">
        <div className="reveal">
          <p className="eyebrow">Our certifications</p>
          <h2 id="certifications-title">Recognised standards. Proven practice.</h2>
          <p className="lede">
            Quality, security and social responsibility credentials that underpin how we deliver for financial services
            clients.
          </p>
        </div>
        <div className="cert-grid">
          {certifications.map((cert) => (
            <div className="cert reveal" key={cert.name}>
              <img
                className="cert-logo"
                src={cert.logo}
                alt=""
                width={cert.width}
                height={cert.height}
                loading="lazy"
                decoding="async"
              />
              <span>{cert.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
