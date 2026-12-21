import { useRef, useState, type FormEvent } from "react";

// CVs are sent through the /api/careers/cv endpoint (server/mailPlugin.ts in dev, api/careers/cv.ts when deployed), which emails them via Brevo.
const ENDPOINT = "/api/careers/cv";
const FALLBACK_EMAIL = "recruitment-dl@ekaggata.com";
const MAX_FILE_BYTES = 3 * 1024 * 1024;
const ALLOWED_EXTENSIONS = [".pdf", ".doc", ".docx"];

type Status = "idle" | "sending" | "sent" | "error";

function toBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1] ?? "");
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

export function CareersForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    // Honeypot: real visitors never fill this in.
    if (data.get("_honey")) return;

    const file = data.get("attachment");
    if (!(file instanceof File) || file.size === 0) {
      setStatus("error");
      setMessage("Please attach your CV or resume.");
      return;
    }
    const extension = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
    if (!ALLOWED_EXTENSIONS.includes(extension)) {
      setStatus("error");
      setMessage("Please upload your CV as a PDF, DOC or DOCX file.");
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setStatus("error");
      setMessage("Your file is larger than 3 MB. Please upload a smaller version.");
      return;
    }

    setStatus("sending");
    setMessage("");
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: String(data.get("firstName") ?? "").trim(),
          lastName: String(data.get("lastName") ?? "").trim(),
          email: String(data.get("email") ?? "").trim(),
          contact: String(data.get("contact") ?? "").trim(),
          jobTitle: String(data.get("jobTitle") ?? "").trim(),
          fileName: file.name,
          fileContent: await toBase64(file),
        }),
      });
      const result = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!response.ok || !result.ok) throw new Error(result.error ?? "Submission failed");
      form.reset();
      setStatus("sent");
      setMessage("Thank you. Your CV has been shared with our recruitment team.");
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error && error.message !== "Submission failed" && error.message !== "Failed to fetch"
          ? `${error.message} You can also email your CV to ${FALLBACK_EMAIL}.`
          : `We could not send your CV just now. Please try again, or email it directly to ${FALLBACK_EMAIL}.`,
      );
    }
  };

  return (
    <form className="career-form reveal" ref={formRef} onSubmit={submit} noValidate={false}>
      <div className="career-form-row">
        <label className="sr" htmlFor="cf-first">First name</label>
        <input id="cf-first" name="firstName" required autoComplete="given-name" placeholder="First Name" />
        <label className="sr" htmlFor="cf-last">Last name</label>
        <input id="cf-last" name="lastName" required autoComplete="family-name" placeholder="Last Name" />
      </div>
      <label className="sr" htmlFor="cf-email">Email</label>
      <input id="cf-email" name="email" type="email" required autoComplete="email" placeholder="Email" />
      <label className="sr" htmlFor="cf-contact">Contact number</label>
      <input
        id="cf-contact"
        name="contact"
        type="tel"
        required
        autoComplete="tel"
        pattern="[0-9+()\s\-]{7,20}"
        title="Enter a valid contact number"
        placeholder="Contact Number"
      />
      <label className="sr" htmlFor="cf-job">Job title</label>
      <input id="cf-job" name="jobTitle" required autoComplete="organization-title" placeholder="Job title" />
      <div className="career-form-file">
        <label htmlFor="cf-file">Upload your CV / resume (PDF, DOC or DOCX, up to 3 MB)</label>
        <input id="cf-file" name="attachment" type="file" required accept=".pdf,.doc,.docx" />
      </div>
      <input className="career-form-honey" name="_honey" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn career-form-submit" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "SENDING…" : "SUBMIT"}
      </button>
      {message ? (
        <p className={status === "error" ? "career-form-msg error" : "career-form-msg"} role="status">
          {message}
        </p>
      ) : null}
    </form>
  );
}
