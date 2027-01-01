import type { NextConfig } from "next"

// GitHub Pages build: a fully static export served under the repo path.
// The workflow sets GITHUB_PAGES=true and PAGES_BASE_PATH (e.g. "/builtbyangelo-landing").
// Static export doesn't support Cache Components or Partial Prefetching, so
// they are only enabled for regular (server) builds.
const isPages = process.env.GITHUB_PAGES === "true"

const nextConfig: NextConfig = {
  ...(isPages
    ? {
        output: "export",
        basePath: process.env.PAGES_BASE_PATH || undefined,
        trailingSlash: true,
      }
    : {
        cacheComponents: true,
        partialPrefetching: true,
      }),
  // Screenshots are pre-optimized WebP files, and static export has no image server.
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
}

export default nextConfig
