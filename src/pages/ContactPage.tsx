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
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "draft" | "error">("idle");
  const [error, setError] = useState("");

  const update = (key: keyof typeof empty, value: string) => {
    setStatus("idle");
    setFields((current) => ({ ...current, [key]: value }));
  };

  // Enquiries are emailed to support@ekaggata.com through /api/contact/enquiry (Brevo). Until that endpoint is
  // configured (no Brevo keys yet), the form falls back to opening a prepared email draft instead.
  const openMailDraft = () => {
    const subject = encodeURIComponent(`${fields.enquiry} — ${fields.company}`);
    const body = encodeURIComponent(
      `Name: ${fields.firstName} ${fields.lastName}\nEmail: ${fields.email}\nCompany: ${fields.company}\nEnquiry: ${fields.enquiry}\n\n${fields.requirements}`,
    );
    window.location.href = `mailto:support@ekaggata.com?subject=${subject}&body=${body}`;
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const honeypot = String(new FormData(event.currentTarget).get("website") ?? "");
    if (honeypot) return;

    setStatus("sending");
    try {
      const response = await fetch("/api/contact/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, website: honeypot }),
      });
      const result = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string; code?: string };
      if (response.ok && result.ok) {
        setFields(empty);
        setStatus("sent");
        return;
      }
      if (response.status === 400 || response.status === 429) {
        setError(result.error ?? "We could not send your enquiry. Please try again.");
        setStatus("error");
        return;
      }
    } catch {
      // Network problem or no backend: use the email draft below.
    }
    openMailDraft();
    setStatus("draft");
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
            <input
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
            />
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
            <button className="btn btn-primary" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send Enquiry →"}
            </button>
            {status === "sent" ? (
              <p role="status">Thank you. Your enquiry has been sent to our team and we will be in touch shortly.</p>
            ) : null}
            {status === "draft" ? (
              <p role="status">Your email draft to support@ekaggata.com is ready. Send it to start the conversation.</p>
            ) : null}
            {status === "error" ? <p role="alert">{error}</p> : null}
          </form>
        </div>
      </section>
    </>
  );
}
