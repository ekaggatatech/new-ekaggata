import { clients } from "../content";

export function Clients() {
  return (
    <section className="section clients" id="clients" aria-labelledby="clients-title">
      <div className="wrap">
        <div className="reveal">
          <p className="eyebrow">Our clients</p>
          <h2 id="clients-title">Trusted by leading firms in BFSI.</h2>
          <p className="lede">We provide services to the leading firms in the BFSI space.</p>
        </div>
        <div className="client-grid">
          {clients.map((client) => (
            <div className={client.logo ? "client reveal" : "client reveal client-name"} key={client.name}>
              {client.logo ? <img className="client-logo" src={client.logo} alt="" /> : null}
              <span>{client.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
