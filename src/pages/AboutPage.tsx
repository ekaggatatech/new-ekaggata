import { aboutIndustries } from "../content";
import { Certifications } from "../sections/Certifications";
import { Ecosystem } from "../sections/Ecosystem";
import { WhyEkaggata } from "../sections/WhyEkaggata";

const approach = [
  {
    index: "01",
    title: "Domain First",
    text: "Start with the business context and the people who operate within it.",
  },
  {
    index: "02",
    title: "Collaborative By Design",
    text: "Bring business, technology and delivery teams into one conversation.",
  },
  {
    index: "03",
    title: "Execution Focused",
    text: "Translate the right ideas into clear plans and purposeful engineering.",
  },
];

export function AboutPage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="about-page-title">
        <div className="hero-bg" aria-hidden="true">
          <img
            src="/images/hero/about-us.png"
            alt=""
          />
        </div>
        <div className="wrap">
          <p className="crumb">Home / About Us</p>
          <p className="eyebrow light">About Ekaggata</p>
          <h1 id="about-page-title">
            Specialist By Focus.
            <br />
            Connected By Approach.
          </h1>
          <p>
            We bring deep financial services understanding and enterprise technology expertise to the challenges that
            matter to your business.
          </p>
          <div className="hero-actions">
            <a className="btn btn-blue" href="#/contact">
              Talk to Our Experts →
            </a>
            <a className="btn btn-line" href="#capabilities">
              Explore Capabilities →
            </a>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="about-delivery-title">
        <div className="wrap intro-grid">
          <div className="intro-frame reveal">
            <img
              src="/images/home/why-ekaggata.png"
              alt="Ekaggata consulting and engineering specialists collaborating"
              loading="lazy"
            />
          </div>
          <div className="intro-copy reveal">
            <p className="eyebrow mono">Built Around Your Business</p>
            <h2 id="about-delivery-title">
              Specialist Expertise.
              <br />
              End-to-End Delivery.
            </h2>
            <p>
              Ekaggata Technologies brings together deep capital markets knowledge and enterprise engineering to help
              financial institutions navigate complexity and build what comes next.
            </p>
            <p>
              From front-to-back investment banking operations to AI-enabled platforms, we connect domain insight,
              specialist people and disciplined delivery.
            </p>
            <a className="btn btn-primary" href="#capabilities">
              Discover Ekaggata →
            </a>
          </div>
        </div>
      </section>

      <section className="section band" aria-labelledby="expertise-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">Our Expertise</p>
            <h2 id="expertise-title">Financial Markets at Our Core.</h2>
            <p className="lede">
              <strong>Capital Markets</strong> / <strong>Investment Banking Operations</strong>
            </p>
            <p className="lede">
              Complemented by AI Solutions, Product Engineering, Technology & Business Consulting and Specialist Staff
              Augmentation.
            </p>
          </div>
          <div className="industry-board">
            <article className="industry-lead reveal">
              <p className="eyebrow light">Explore Industries</p>
              <h3>Financial Services. In Depth.</h3>
              <p>Domain understanding across the financial services value chain.</p>
              <a href="#/industries">Explore Industries →</a>
            </article>
            {aboutIndustries.map((name) => (
              <a className="industry-card reveal" href="#/industries" key={name}>
                <strong>{name}</strong>
                <span>Explore our expertise</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="approach-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">Our Approach</p>
            <h2 id="approach-title">Understand Deeply. Engineer Thoughtfully. Deliver Together.</h2>
          </div>
          <div className="approach-grid">
            {approach.map((item) => (
              <article className="approach-card reveal" key={item.index}>
                <p className="eyebrow mono">{item.index}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <WhyEkaggata />
      <Certifications tone="band" />
      <Ecosystem />

      <section className="section careers-band" id="careers" aria-labelledby="careers-title">
        <div className="wrap reveal">
          <p className="eyebrow light">Careers at Ekaggata</p>
          <h2 id="careers-title">
            Bring Your Expertise.
            <br />
            Build What Comes Next.
          </h2>
          <p>
            Interested in capital markets, enterprise engineering or AI? Start a conversation about future opportunities
            with Ekaggata.
          </p>
          <a className="btn btn-blue" href="#/careers">
            Explore Career Opportunities →
          </a>
          <p className="fine">Current vacancies and application details to be confirmed. No open roles are implied.</p>
        </div>
      </section>
    </>
  );
}
