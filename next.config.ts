import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Plain HTML/CSS/JS in out/, served by Azure Static Web Apps. All data is fetched in the browser.
  output: "export",
  // cacheComponents and partialPrefetching need a server, which a static export doesn't have.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
