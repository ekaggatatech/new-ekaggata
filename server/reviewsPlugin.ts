import { loadEnv, type Connect, type Plugin } from "vite";
import { loadGoogleReviews } from "./googleReviews.ts";

function middleware(apiKey: () => string): Connect.NextHandleFunction {
  return async (req, res, next) => {
    const path = req.url?.split("?")[0];
    if (path !== "/api/reviews") {
      next();
      return;
    }
    try {
      const review = await loadGoogleReviews(apiKey());
      res.statusCode = 200;
      res.setHeader("Content-Type", "application/json");
      res.setHeader("Cache-Control", "no-cache");
      res.end(JSON.stringify(review));
    } catch {
      console.error("Google reviews request failed");
      res.statusCode = 200;
      res.setHeader("Content-Type", "application/json");
      res.end(
        JSON.stringify({
          source: "Google",
          href: "https://www.google.com/maps/search/?api=1&query=Ekaggata+Technologies+and+Consultancy+Services+Trifecta+Adatto+Bengaluru",
          basis: "Google reviews",
          rating: null,
          count: null,
          quotes: [],
        }),
      );
    }
  };
}

export function reviewsApi(): Plugin {
  let apiKey = "";
  return {
    name: "reviews-api",
    configResolved(config) {
      apiKey = loadEnv(config.mode, config.root, "").GOOGLE_PLACES_API_KEY ?? "";
    },
    configureServer(server) {
      server.middlewares.use(middleware(() => apiKey));
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware(() => apiKey));
    },
  };
}
