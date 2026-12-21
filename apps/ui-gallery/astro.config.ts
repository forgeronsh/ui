import react from "@astrojs/react";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://ui.forgeron.sh",
  // The old pages keep their address: a link in a README or a post still lands on the right part.
  redirects: {
    "/components": "/components/button",
    "/docs/installation": "/registry",
    "/docs/[slug]": "/components/[slug]",
    "/identity/logo": "/foundations",
    "/identity/colors": "/foundations",
    "/identity/typography": "/foundations",
    "/identity/tokens": "/foundations",
  },
  server: { port: 5181 },
  integrations: [react()],
  // The workspace packages ship as TypeScript sources: Vite compiles them.
  vite: {
    ssr: {
      noExternal: ["@forgeron/ui", "@forgeron/icons"],
    },
  },
});
