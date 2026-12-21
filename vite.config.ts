import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { reviewsApi } from "./server/reviewsPlugin.ts";
import { mailApi } from "./server/mailPlugin.ts";
import { caseStudiesApi } from "./server/caseStudiesPlugin.ts";

export default defineConfig({
  plugins: [react(), reviewsApi(), mailApi(), caseStudiesApi()],
});
