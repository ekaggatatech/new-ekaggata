import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { reviewsApi } from "./server/reviewsPlugin.ts";

export default defineConfig({
  plugins: [react(), reviewsApi()],
});
