// Serverless version of /api/case-studies for hosts such as Vercel (the Vite plugin only covers dev and preview).
import { publishedCaseStudies } from "../src/caseStudiesData";

type Res = {
  status: (code: number) => Res;
  setHeader: (name: string, value: string) => void;
  json: (body: unknown) => void;
};

export default function handler(_req: unknown, res: Res) {
  res.setHeader("Cache-Control", "s-maxage=60, stale-while-revalidate=300");
  res.status(200).json({ caseStudies: publishedCaseStudies });
}
