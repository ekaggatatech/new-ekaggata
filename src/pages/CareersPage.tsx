// import { CareersForm } from "../sections/CareersForm"; // re-enable together with the CV form section below

const interests = [
  {
    index: "01",
    title: "Capital Markets",
    text: "Trade lifecycle, platforms and specialist operations across institutional banking.",
    href: "#/industries",
  },
  {
    index: "02",
    title: "Enterprise Engineering",
    text: "Product engineering, platforms and delivery teams for complex enterprise systems.",
    href: "#/services",
  },
  {
    index: "03",
    title: "AI & Automation",
    text: "Generative AI, agentic workflows and intelligent operations with governance in mind.",
    href: "#/ai",
  },
];

const reasons = [
  {
    title: "Domain Depth",
    text: "Work with teams that understand capital markets, banking operations and enterprise platforms.",
  },
  {
    title: "Meaningful Delivery",
    text: "Contribute to transformation programmes and products that reach production, not just decks.",
  },
  {
    title: "Growth Across Locations",
    text: "Build your career across Bengaluru, Noida and Brisbane with specialists across consulting, AI and engineering.",
  },
];

export function CareersPage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="careers-page-title">
        <div className="hero-bg" aria-hidden="true">
          <img
            src="/images/hero/careers.png"
            alt=""
          />
        </div>
        <div className="wrap">
          <p className="crumb">Home / Careers</p>
          <p className="eyebrow light">Life at Ekaggata</p>
          <h1 id="careers-page-title">
            Bring Your Expertise.
            <br />
            Build What Comes Next.
          </h1>
          <p>
            Join specialists across consulting, AI engineering, investment banking operations and product development —
            and help enterprises transform with purpose.
          </p>
          <div className="hero-actions">
            <a className="btn btn-blue" href="#/contact">
              Start a Conversation →
            </a>
            <a className="btn btn-line" href="#/careers/careers-interests">
              Explore Focus Areas →
            </a>
            <a className="btn btn-line" href="#/life">
              Life at Ekaggata →
            </a>
            {/* When the CV form is re-enabled, add a hero button for it:
            <a className="btn btn-line" href="#/careers/apply">
              Share Your CV →
            </a> */}
          </div>
          <p className="fine">
            Current vacancies and application details to be confirmed. No open roles are implied.
          </p>
        </div>
      </section>

      <section className="section" id="careers-interests" aria-labelledby="careers-interests-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">Where You Can Contribute</p>
            <h2 id="careers-interests-title">Capital Markets. Enterprise Engineering. AI.</h2>
            <p className="lede">
              Tell us where your expertise sits. We will connect you with the right conversation about future
              opportunities.
            </p>
          </div>
          <div className="practice-cap-grid">
            {interests.map((item) => (
              <article className="practice-cap-card reveal" key={item.title}>
                <p className="eyebrow mono">{item.index}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <footer>
                  <a href={item.href}>Explore →</a>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section band" aria-labelledby="careers-why">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">Why Ekaggata</p>
            <h2 id="careers-why">Great Technology Begins With Great People.</h2>
          </div>
          <div className="approach-grid">
            {reasons.map((item) => (
              <article className="approach-card reveal" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CV form: disabled until the Brevo endpoint is available on the main site.
          To re-enable: uncomment this block and the CareersForm import at the top of the file.
      <section className="section" id="apply" aria-labelledby="careers-apply">
        <div className="wrap career-apply">
          <div className="section-head reveal">
            <p className="eyebrow mono">Join Our Team</p>
            <h2 id="careers-apply">Share Your CV With Us.</h2>
            <p className="lede">
              Tell us a little about yourself and upload your CV or resume. Our recruitment team will get in touch when
              opportunities align with your expertise.
            </p>
          </div>
          <CareersForm />
        </div>
      </section>
      */}

      <section className="section cta" aria-labelledby="careers-cta">
        <div className="wrap reveal">
          <p className="eyebrow light">Partner With Ekaggata</p>
          <h2 id="careers-cta">Ready to Build What&apos;s Next?</h2>
          <p>
            Share your background and interests. We will follow up when opportunities align with your expertise.
          </p>
          <div className="cta-actions">
            <a className="btn btn-blue" href="mailto:support@ekaggata.com">
              Talk to Our Team →
            </a>
            <a className="btn btn-line" href="#/contact">
              Contact Us →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
