import type { NextConfig } from "next";

/**
 * Set STATIC_EXPORT=true when building a static ZIP bundle (`npm run export`),
 * or uncomment `output: "export"` directly for static-only hosting.
 * By default, builds cleanly for Vercel and Node.js deployments.
 */
const isStaticExport = process.env.STATIC_EXPORT === "true";

const nextConfig: NextConfig = {
  ...(isStaticExport
    ? {
        output: "export",
        images: {
          unoptimized: true,
        },
      }
    : {
        cacheComponents: true,
        partialPrefetching: true,
      }),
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
