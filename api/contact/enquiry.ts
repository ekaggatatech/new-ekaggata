// Serverless version of /api/contact/enquiry for hosts such as Vercel. Set the env vars in the host's dashboard.
import { handleEnquiry, readMailConfig } from "../../server/mailCore";

type Req = { method?: string; body?: unknown; headers: Record<string, string | string[] | undefined> };
type Res = {
  status: (code: number) => Res;
  setHeader: (name: string, value: string) => void;
  json: (body: unknown) => void;
};

export default async function handler(req: Req, res: Res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: "Method not allowed" });
    return;
  }
  const forwarded = req.headers["x-forwarded-for"];
  const ip = (Array.isArray(forwarded) ? forwarded[0] : forwarded)?.split(",")[0].trim() ?? "unknown";
  const body = typeof req.body === "object" && req.body ? (req.body as Record<string, unknown>) : {};
  const result = await handleEnquiry(readMailConfig(process.env), body, ip);
  res.status(result.status).json(result.body);
}
