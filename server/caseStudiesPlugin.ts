import type { Connect, Plugin } from "vite";
import { publishedCaseStudies } from "../src/caseStudiesData.ts";

function middleware(): Connect.NextHandleFunction {
  return (req, res, next) => {
    const path = req.url?.split("?")[0];
    if (path !== "/api/case-studies") {
      next();
      return;
    }
    if (req.method !== "GET") {
      res.statusCode = 405;
      res.end();
      return;
    }
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json");
    res.setHeader("Cache-Control", "no-cache");
    res.end(JSON.stringify({ caseStudies: publishedCaseStudies }));
  };
}

export function caseStudiesApi(): Plugin {
  return {
    name: "case-studies-api",
    configureServer(server) {
      server.middlewares.use(middleware());
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware());
    },
  };
}
