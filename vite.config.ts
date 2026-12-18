import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { reviewsApi } from "./server/reviewsPlugin.ts";
import { careersApi } from "./server/careersPlugin.ts";
import { caseStudiesApi } from "./server/caseStudiesPlugin.ts";

export default defineConfig({
  plugins: [react(), reviewsApi(), careersApi(), caseStudiesApi()],
});
