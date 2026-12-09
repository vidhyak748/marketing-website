import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Dev only: let phones/tablets on the local network load the dev assets (JS/HMR).
  // Without this, Next blocks them and the page renders but never hydrates (menus don't open).
  allowedDevOrigins: ['192.168.*.*', '10.*.*.*', '*.local'],
  partialPrefetching: true,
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
