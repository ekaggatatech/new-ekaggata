// Dev/preview middleware for the form endpoints: /api/careers/cv and /api/contact/enquiry.
// On a deployed host the same logic runs from the serverless functions in api/.
import type { IncomingMessage } from "node:http";
import { loadEnv, type Connect, type Plugin } from "vite";
import { handleCv, handleEnquiry, MAX_BODY_BYTES, readMailConfig, type MailConfig, type MailResult } from "./mailCore.ts";

const routes: Record<string, (config: MailConfig, body: Record<string, unknown>, ip: string) => Promise<MailResult>> = {
  "/api/careers/cv": handleCv,
  "/api/contact/enquiry": handleEnquiry,
};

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

function middleware(getConfig: () => MailConfig): Connect.NextHandleFunction {
  return async (req, res, next) => {
    const handler = routes[req.url?.split("?")[0] ?? ""];
    if (!handler) {
      next();
      return;
    }

    const send = (result: MailResult) => {
      res.statusCode = result.status;
      res.setHeader("Content-Type", "application/json");
      res.setHeader("Cache-Control", "no-store");
      res.end(JSON.stringify(result.body));
    };

    if (req.method !== "POST") {
      send({ status: 405, body: { ok: false, error: "Method not allowed" } });
      return;
    }

    try {
      const body = JSON.parse(await readBody(req)) as Record<string, unknown>;
      send(await handler(getConfig(), body, req.socket.remoteAddress ?? "unknown"));
    } catch (error) {
      console.error("Form submission failed:", error instanceof Error ? error.message : "unknown error");
      send({ status: 400, body: { ok: false, error: "We could not process your submission." } });
    }
  };
}

export function mailApi(): Plugin {
  let config = readMailConfig({});
  return {
    name: "mail-api",
    configResolved(resolved) {
      config = readMailConfig(loadEnv(resolved.mode, resolved.root, ""));
    },
    configureServer(server) {
      server.middlewares.use(middleware(() => config));
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware(() => config));
    },
  };
}
