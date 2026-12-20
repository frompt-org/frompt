import { defineConfig } from "cf/config";

// Deploys this folder as an assets-only Worker (no server-side code).
// Run from this folder: cf deploy .
// The account comes from the environment (CLOUDFLARE_ACCOUNT_ID), never from this file.
export default defineConfig({
  worker: {
    name: "frompt-site",
    compatibilityDate: "2026-12-12",
    // frompt.org serves the site. frompt.dev stays attached so its hostname keeps
    // resolving; a Redirect Rule on the frompt.dev zone answers every request
    // there with a 301 to frompt.org before this Worker runs (see README.md, Deploy).
    domains: ["frompt.org", "frompt.dev"],
  },
});
