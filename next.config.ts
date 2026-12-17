import path from "node:path";

import type { NextConfig } from "next";

/**
 * GitHub Pages builds a fully static export served from /<repo>/. Local and
 * server deployments keep the standalone output.
 */
const isPages = process.env.GITHUB_PAGES === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  output: isPages ? "export" : "standalone",
  basePath,
  ...(isPages
    ? {
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {}),
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
