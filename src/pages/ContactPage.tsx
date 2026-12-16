import { useState, type FormEvent } from "react";
import { addresses, enquiryTypes } from "../content";

const empty = {
  firstName: "",
  lastName: "",
  email: "",
  company: "",
  enquiry: enquiryTypes[0].title,
  requirements: "",
};

export function ContactPage() {
  const [fields, setFields] = useState(empty);
  const [sent, setSent] = useState(false);

  const update = (key: keyof typeof empty, value: string) => {
    setSent(false);
    setFields((current) => ({ ...current, [key]: value }));
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(`${fields.enquiry} — ${fields.company}`);
    const body = encodeURIComponent(
      `Name: ${fields.firstName} ${fields.lastName}\nEmail: ${fields.email}\nCompany: ${fields.company}\nEnquiry: ${fields.enquiry}\n\n${fields.requirements}`,
    );
    window.location.href = `mailto:sales@ekaggata.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <>
      <section className="page-hero" aria-labelledby="contact-page-title">
        <div className="hero-bg" aria-hidden="true">
          <img
            src="/images/hero/about-us.png"
            alt=""
          />
        </div>
        <div className="wrap">
          <p className="crumb">Home / Contact</p>
          <p className="eyebrow light">Partner With Ekaggata</p>
          <h1 id="contact-page-title">
            Let&apos;s Build What&apos;s Next.
          </h1>
          <p>
            Whether you are transforming technology, scaling operations or exploring AI-driven innovation, tell us what
            you are working on.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="help-title">
        <div className="wrap contact-layout">
          <div>
            <div className="section-head">
              <p className="eyebrow mono">Let&apos;s Talk</p>
              <h2 id="help-title">How Can We Help?</h2>
              <p className="lede">Choose the conversation that best matches your needs.</p>
            </div>
            <div className="help-list">
              {enquiryTypes.map((item) => (
                <button
                  className={fields.enquiry === item.title ? "help-card active" : "help-card"}
                  type="button"
                  key={item.title}
                  onClick={() => update("enquiry", item.title)}
                  aria-pressed={fields.enquiry === item.title}
                >
                  <strong>
                    {item.title} <span aria-hidden="true">→</span>
                  </strong>
                  <span>{item.text}</span>
                </button>
              ))}
            </div>
            <div className="contact-offices">
              {addresses.map((office) => (
                <div key={office.label}>
                  <p className="eyebrow mono">{office.label}</p>
                  {office.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <form className="enquiry" onSubmit={submit}>
            <p className="eyebrow mono">Enquiry Form</p>
            <h3>Tell Us About Your Requirements</h3>
            <p className="fine">Fields marked * are required.</p>
            <div className="form-row">
              <label>
                First name *
                <input
                  required
                  autoComplete="given-name"
                  placeholder="Your first name"
                  value={fields.firstName}
                  onChange={(event) => update("firstName", event.target.value)}
                />
              </label>
              <label>
                Last name *
                <input
                  required
                  autoComplete="family-name"
                  placeholder="Your last name"
                  value={fields.lastName}
                  onChange={(event) => update("lastName", event.target.value)}
                />
              </label>
            </div>
            <label>
              Work email *
              <input
                required
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                value={fields.email}
                onChange={(event) => update("email", event.target.value)}
              />
            </label>
            <label>
              Company *
              <input
                required
                autoComplete="organization"
                placeholder="Your organisation"
                value={fields.company}
                onChange={(event) => update("company", event.target.value)}
              />
            </label>
            <label>
              Enquiry type *
              <select required value={fields.enquiry} onChange={(event) => update("enquiry", event.target.value)}>
                {enquiryTypes.map((item) => (
                  <option key={item.title}>{item.title}</option>
                ))}
              </select>
            </label>
            <label>
              Requirements *
              <textarea
                required
                rows={5}
                placeholder="Tell us about the work, timeline and what you need."
                value={fields.requirements}
                onChange={(event) => update("requirements", event.target.value)}
              />
            </label>
            <button className="btn btn-primary" type="submit">
              Send Enquiry →
            </button>
            {sent ? (
              <p role="status">Your email draft to sales@ekaggata.com is ready. Send it to start the conversation.</p>
            ) : null}
          </form>
        </div>
      </section>
    </>
  );
}
