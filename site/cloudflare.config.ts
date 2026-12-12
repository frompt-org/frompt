import { defineConfig } from "cf/config";

// Deploys this folder as an assets-only Worker (no server-side code).
// Run from this folder: cf deploy .
// The account comes from the environment (CLOUDFLARE_ACCOUNT_ID), never from this file.
export default defineConfig({
  worker: {
    name: "frompt-site",
    compatibilityDate: "2026-12-12",
    domains: ["frompt.dev"],
  },
});
