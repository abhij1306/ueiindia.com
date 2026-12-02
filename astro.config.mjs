// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Static output only: the same dist/ deploys to Vercel or Cloudflare Pages.
export default defineConfig({
  site: "https://ueiindia.com",
  output: "static",
  trailingSlash: "always",
  build: { format: "directory" },
  integrations: [sitemap({ filter: (page) => !page.includes("404") })],
  vite: { plugins: [tailwindcss()] },
  server: { port: 3300, open: false },
  devToolbar: { enabled: false },
});
