import type { NextConfig } from "next";

/**
 * STATIC_EXPORT=1 builds a static copy of the site into `out/` for the
 * GitHub Pages preview (.github/workflows/pages.yml). Static exports don't
 * support Cache Components or Partial Prefetching yet, so those are only on
 * for the normal server build. BASE_PATH is the repo sub-path on Pages.
 */
const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = staticExport
  ? {
      output: "export",
      basePath: process.env.BASE_PATH || undefined,
      trailingSlash: true,
      images: { unoptimized: true },
    }
  : {
      cacheComponents: true,
      partialPrefetching: true,
    };

export default nextConfig;
