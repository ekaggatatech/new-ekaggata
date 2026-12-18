import type { IncomingMessage } from "node:http";
import { loadEnv, type Connect, type Plugin } from "vite";

const MAX_BODY_BYTES = 8 * 1024 * 1024; // base64 of a 5 MB file is ~6.7 MB
const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = [".pdf", ".doc", ".docx"];
const RATE_LIMIT = 5; // submissions per IP per hour
const RATE_WINDOW_MS = 60 * 60 * 1000;

type Config = {
  apiKey: string;
  recipient: string;
  senderEmail: string;
  senderName: string;
};

const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);
}

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks: Buffer[] = [];
    req.on("data", (chunk: Buffer) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error("too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function middleware(getConfig: () => Config): Connect.NextHandleFunction {
  return async (req, res, next) => {
    const path = req.url?.split("?")[0];
    if (path !== "/api/careers/cv") {
      next();
      return;
    }

    const send = (status: number, body: Record<string, unknown>) => {
      res.statusCode = status;
      res.setHeader("Content-Type", "application/json");
      res.setHeader("Cache-Control", "no-store");
      res.end(JSON.stringify(body));
    };

    if (req.method !== "POST") {
      send(405, { ok: false, error: "Method not allowed" });
      return;
    }

    const config = getConfig();
    if (!config.apiKey || !config.senderEmail || !config.recipient) {
      console.error("CV submission failed: BREVO_API_KEY / BREVO_SENDER_EMAIL / CV_RECIPIENT are not configured");
      send(500, { ok: false, error: "Email sending is not configured" });
      return;
    }

    const ip = req.socket.remoteAddress ?? "unknown";
    if (rateLimited(ip)) {
      send(429, { ok: false, error: "Too many submissions. Please try again later." });
      return;
    }

    try {
      const body = JSON.parse(await readBody(req)) as Record<string, unknown>;
      if (body.website) {
        // Honeypot field was filled in: pretend success.
        send(200, { ok: true });
        return;
      }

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
        send(400, { ok: false, error: "Please check the form and your CV file, then try again." });
        return;
      }

      const fullName = `${firstName} ${lastName}`;
      const response = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: { "api-key": config.apiKey, "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({
          sender: { name: config.senderName, email: config.senderEmail },
          to: [{ email: config.recipient }],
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
        }),
      });

      if (!response.ok) {
        console.error(`Brevo request failed: ${response.status} ${(await response.text()).slice(0, 300)}`);
        send(502, { ok: false, error: "We could not send your CV just now." });
        return;
      }
      send(200, { ok: true });
    } catch (error) {
      console.error("CV submission failed:", error instanceof Error ? error.message : "unknown error");
      send(400, { ok: false, error: "We could not process your submission." });
    }
  };
}

export function careersApi(): Plugin {
  let config: Config = { apiKey: "", recipient: "", senderEmail: "", senderName: "Ekaggata Careers" };
  return {
    name: "careers-api",
    configResolved(resolved) {
      const env = loadEnv(resolved.mode, resolved.root, "");
      config = {
        apiKey: env.BREVO_API_KEY ?? "",
        recipient: env.CV_RECIPIENT || "recruitment-dl@ekaggata.com",
        senderEmail: env.BREVO_SENDER_EMAIL ?? "",
        senderName: env.BREVO_SENDER_NAME || "Ekaggata Careers",
      };
    },
    configureServer(server) {
      server.middlewares.use(middleware(() => config));
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware(() => config));
    },
  };
}
