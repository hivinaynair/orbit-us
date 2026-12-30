import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: [
    "@repo/ui",
    "@repo/db",
    "@repo/astro",
    "@repo/places",
    "@repo/panchang",
    "@repo/content",
    "@repo/research",
    "@repo/daily",
  ],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
    },
  },
};

export default nextConfig;
