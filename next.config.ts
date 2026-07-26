import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Standalone design prototype. Not deployed to production. */
  turbopack: {
    // Pin explicitly — the root repo's pnpm-workspace.yaml would otherwise
    // be inferred as the project root since it's a parent directory.
    root: __dirname,
  },
};

export default nextConfig;
