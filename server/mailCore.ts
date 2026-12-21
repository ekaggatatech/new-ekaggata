// Shared email logic for the CV and enquiry forms. Used by both the Vite dev/preview plugin
// (server/mailPlugin.ts) and the Vercel serverless functions in api/. Sending goes through Brevo.
// All secrets come from environment variables and never reach the browser.

export const MAX_BODY_BYTES = 5 * 1024 * 1024; // Vercel rejects request bodies above ~4.5 MB
export const MAX_FILE_BYTES = 3 * 1024 * 1024; // base64 of 3 MB is ~4 MB
const ALLOWED_EXTENSIONS = [".pdf", ".doc", ".docx"];
const RATE_LIMIT = 5; // submissions per IP per hour
const RATE_WINDOW_MS = 60 * 60 * 1000;

export type MailConfig = {
  apiKey: string;
  senderEmail: string;
  cvRecipient: string;
  enquiryRecipient: string;
};

export type MailResult = { status: number; body: Record<string, unknown> };

export function readMailConfig(env: Record<string, string | undefined>): MailConfig {
  return {
    apiKey: (env.BREVO_API_KEY ?? "").trim(),
    senderEmail: (env.BREVO_SENDER_EMAIL ?? "").trim(),
    cvRecipient: (env.CV_RECIPIENT ?? "").trim() || "recruitment-dl@ekaggata.com",
    enquiryRecipient: (env.ENQUIRY_RECIPIENT ?? "").trim() || "support@ekaggata.com",
  };
}

const hits = new Map<string, number[]>();

function rateLimited(kind: string, ip: string) {
  const key = `${kind}:${ip}`;
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);
}

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

type BrevoMail = {
  sender: { name: string; email: string };
  to: { email: string }[];
  replyTo: { email: string; name: string };
  subject: string;
  htmlContent: string;
  attachment?: { name: string; content: string }[];
};

async function sendWithBrevo(config: MailConfig, mail: BrevoMail): Promise<boolean> {
  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": config.apiKey, "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify(mail),
  });
  if (!response.ok) {
    console.error(`Brevo request failed: ${response.status} ${(await response.text()).slice(0, 300)}`);
    return false;
  }
  return true;
}

function notConfigured(config: MailConfig, recipient: string): MailResult | null {
  if (config.apiKey && config.senderEmail && recipient) return null;
  console.error("Email sending is not configured: set BREVO_API_KEY and BREVO_SENDER_EMAIL");
  return { status: 500, body: { ok: false, error: "Email sending is not configured", code: "not_configured" } };
}

export async function handleCv(config: MailConfig, body: Record<string, unknown>, ip: string): Promise<MailResult> {
  const missing = notConfigured(config, config.cvRecipient);
  if (missing) return missing;
  if (rateLimited("cv", ip)) {
    return { status: 429, body: { ok: false, error: "Too many submissions. Please try again later." } };
  }
  if (body.website) return { status: 200, body: { ok: true } }; // honeypot

  const firstName = text(body.firstName, 80);
  const lastName = text(body.lastName, 80);
  const email = text(body.email, 200);
  const contact = text(body.contact, 30);
  const jobTitle = text(body.jobTitle, 150);
  const fileName = text(body.fileName, 150).replace(/[^\w.\- ()]/g, "_");
  const fileContent = typeof body.fileContent === "string" ? body.fileContent : "";

  const extension = fileName.slice(fileName.lastIndexOf(".")).toLowerCase();
  const fileBytes = Math.floor((fileContent.length * 3) / 4);
  if (
    !firstName ||
    !lastName ||
    !jobTitle ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !/^[0-9+()\s-]{7,20}$/.test(contact) ||
    !fileName ||
    !fileContent ||
    !/^[A-Za-z0-9+/=]+$/.test(fileContent) ||
    !ALLOWED_EXTENSIONS.includes(extension) ||
    fileBytes > MAX_FILE_BYTES
  ) {
    return { status: 400, body: { ok: false, error: "Please check the form and your CV file, then try again." } };
  }

  const fullName = `${firstName} ${lastName}`;
  const sent = await sendWithBrevo(config, {
    sender: { name: "Ekaggata Careers", email: config.senderEmail },
    to: [{ email: config.cvRecipient }],
    replyTo: { email, name: fullName },
    subject: `CV submission: ${fullName} — ${jobTitle}`,
    htmlContent: `<p>A new CV was submitted through the Ekaggata careers page.</p>
<table cellpadding="6" style="border-collapse:collapse">
<tr><td><b>Name</b></td><td>${escapeHtml(fullName)}</td></tr>
<tr><td><b>Email</b></td><td>${escapeHtml(email)}</td></tr>
<tr><td><b>Contact number</b></td><td>${escapeHtml(contact)}</td></tr>
<tr><td><b>Job title</b></td><td>${escapeHtml(jobTitle)}</td></tr>
</table>
<p>The CV is attached.</p>`,
    attachment: [{ name: fileName, content: fileContent }],
  });
  return sent
    ? { status: 200, body: { ok: true } }
    : { status: 502, body: { ok: false, error: "We could not send your CV just now." } };
}

export async function handleEnquiry(config: MailConfig, body: Record<string, unknown>, ip: string): Promise<MailResult> {
  const missing = notConfigured(config, config.enquiryRecipient);
  if (missing) return missing;
  if (rateLimited("enquiry", ip)) {
    return { status: 429, body: { ok: false, error: "Too many submissions. Please try again later." } };
  }
  if (body.website) return { status: 200, body: { ok: true } }; // honeypot

  const firstName = text(body.firstName, 80);
  const lastName = text(body.lastName, 80);
  const email = text(body.email, 200);
  const company = text(body.company, 150);
  const enquiry = text(body.enquiry, 100);
  const requirements = text(body.requirements, 5000);

  if (!firstName || !lastName || !company || !enquiry || !requirements || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: 400, body: { ok: false, error: "Please check the form and try again." } };
  }

  const fullName = `${firstName} ${lastName}`;
  const sent = await sendWithBrevo(config, {
    sender: { name: "Ekaggata Website", email: config.senderEmail },
    to: [{ email: config.enquiryRecipient }],
    replyTo: { email, name: fullName },
    subject: `${enquiry} — ${company}`,
    htmlContent: `<p>A new enquiry was submitted through the Ekaggata contact page.</p>
<table cellpadding="6" style="border-collapse:collapse">
<tr><td><b>Name</b></td><td>${escapeHtml(fullName)}</td></tr>
<tr><td><b>Email</b></td><td>${escapeHtml(email)}</td></tr>
<tr><td><b>Company</b></td><td>${escapeHtml(company)}</td></tr>
<tr><td><b>Enquiry type</b></td><td>${escapeHtml(enquiry)}</td></tr>
</table>
<p style="white-space:pre-wrap">${escapeHtml(requirements)}</p>`,
  });
  return sent
    ? { status: 200, body: { ok: true } }
    : { status: 502, body: { ok: false, error: "We could not send your enquiry just now." } };
}
