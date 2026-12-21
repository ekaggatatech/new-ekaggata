// Production Node server for Hostinger and other hosts that run a persistent process.
// Serves the Vite build from dist/ and the same /api routes used in local Vite dev.
import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { publishedCaseStudies } from "../src/caseStudiesData.js";
import { loadGoogleReviews } from "./googleReviews.js";
import { handleCv, handleEnquiry, MAX_BODY_BYTES, readMailConfig, type MailResult } from "./mailCore.js";

const root = resolve(fileURLToPath(new URL(".", import.meta.url)), "..", "..");
const dist = join(root, "dist");

const mime: Record<string, string> = {
  ".css": "text/css; charset=utf-8",
  ".gif": "image/gif",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
};

const lockedEnv = new Set(Object.keys(process.env));

function loadEnvFile(path: string, override: boolean) {
  if (!existsSync(path)) return;
  for (const line of readFileSync(path, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq < 1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (lockedEnv.has(key)) continue;
    if (override || process.env[key] === undefined) process.env[key] = value;
  }
}

loadEnvFile(join(root, ".env"), false);
loadEnvFile(join(root, ".env.local"), true);

function sendJson(res: ServerResponse, status: number, body: unknown, cache = "no-store") {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", cache);
  res.end(JSON.stringify(body));
}

function sendMailResult(res: ServerResponse, result: MailResult) {
  sendJson(res, result.status, result.body);
}

function clientIp(req: IncomingMessage) {
  const forwarded = req.headers["x-forwarded-for"];
  const value = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  return value?.split(",")[0].trim() || req.socket.remoteAddress || "unknown";
}

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolveBody, reject) => {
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
    req.on("end", () => resolveBody(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function safeFile(urlPath: string) {
  const decoded = decodeURIComponent(urlPath.split("?")[0] || "/");
  const relative = decoded === "/" ? "index.html" : decoded.replace(/^\/+/, "");
  const resolved = resolve(dist, normalize(relative));
  if (resolved !== dist && !resolved.startsWith(dist + sep)) return null;
  return resolved;
}

function sendFile(res: ServerResponse, filePath: string, cache: string) {
  const type = mime[extname(filePath).toLowerCase()] ?? "application/octet-stream";
  res.statusCode = 200;
  res.setHeader("Content-Type", type);
  res.setHeader("Cache-Control", cache);
  createReadStream(filePath).pipe(res);
}

async function handleApi(req: IncomingMessage, res: ServerResponse, path: string) {
  if (path === "/api/reviews") {
    if (req.method !== "GET") {
      sendJson(res, 405, { ok: false, error: "Method not allowed" });
      return;
    }
    try {
      sendJson(res, 200, await loadGoogleReviews((process.env.GOOGLE_PLACES_API_KEY ?? "").trim()), "no-cache");
    } catch {
      sendJson(
        res,
        200,
        {
          source: "Google",
          href: "https://www.google.com/maps/place/Ekaggata+Technologies+%26+Consultancy+Services+Private+Limited/@12.9936445,77.6993401,17z/data=!4m6!3m5!1s0x3bae11a10cfb1dd3:0x21bc19e6e65a0faf!8m2!3d12.9936445!4d77.6993401",
          basis: "Google reviews",
          rating: null,
          count: null,
          quotes: [],
        },
        "no-cache",
      );
    }
    return;
  }

  if (path === "/api/case-studies") {
    if (req.method !== "GET") {
      sendJson(res, 405, { ok: false, error: "Method not allowed" });
      return;
    }
    sendJson(res, 200, { caseStudies: publishedCaseStudies }, "no-cache");
    return;
  }

  const mailHandler = path === "/api/careers/cv" ? handleCv : path === "/api/contact/enquiry" ? handleEnquiry : null;
  if (!mailHandler) {
    sendJson(res, 404, { ok: false, error: "Not found" });
    return;
  }
  if (req.method !== "POST") {
    sendMailResult(res, { status: 405, body: { ok: false, error: "Method not allowed" } });
    return;
  }
  try {
    const body = JSON.parse(await readBody(req)) as Record<string, unknown>;
    sendMailResult(res, await mailHandler(readMailConfig(process.env), body, clientIp(req)));
  } catch (error) {
    console.error("Form submission failed:", error instanceof Error ? error.message : "unknown error");
    sendMailResult(res, { status: 400, body: { ok: false, error: "We could not process your submission." } });
  }
}

function handleStatic(req: IncomingMessage, res: ServerResponse, path: string) {
  const accept = String(req.headers.accept ?? "");
  if ((path === "/" || path === "/index.html") && accept.toLowerCase().includes("text/markdown")) {
    const markdown = join(dist, "index.md");
    if (existsSync(markdown)) {
      sendFile(res, markdown, "no-cache");
      return;
    }
  }

  const filePath = safeFile(path);
  if (filePath && existsSync(filePath) && statSync(filePath).isFile()) {
    const hashed = path.startsWith("/assets/");
    sendFile(res, filePath, hashed ? "public, max-age=31536000, immutable" : "public, max-age=0");
    return;
  }

  const index = join(dist, "index.html");
  if (existsSync(index)) {
    sendFile(res, index, "no-cache");
    return;
  }

  res.statusCode = 404;
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.end("Not found");
}

const server = createServer((req, res) => {
  const path = req.url?.split("?")[0] ?? "/";
  if (path.startsWith("/api/")) {
    void handleApi(req, res, path);
    return;
  }
  handleStatic(req, res, path);
});

const port = Number(process.env.PORT) || 3000;
server.listen(port, "0.0.0.0", () => {
  console.log(`Ekaggata server listening on ${port}`);
});
