import { clients } from "../content";

const copies = [0, 1, 2, 3];

export function TrustStrip() {
  return (
    <section className="trust-strip" id="trust" aria-labelledby="trust-title">
      <div className="wrap">
        <h2 id="trust-title">Trusted by Leading Global Enterprises</h2>
        <div className="trust-marquee" aria-label="Client logos">
          <div className="trust-track">
            {copies.map((copy) => (
              <div className="trust-set" key={copy} aria-hidden={copy > 0}>
                {clients.map((client) => (
                  <div className="trust-logo" key={`${copy}-${client.name}`}>
                    {client.logo ? <img src={client.logo} alt="" width={160} height={48} loading="lazy" decoding="async" /> : null}
                    <span>{client.name}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
