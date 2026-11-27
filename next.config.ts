import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the project root so a stray lockfile in the home directory is ignored.
  turbopack: {
    root: path.join(__dirname),
  },
  // Projects and images are read from data/ at runtime; make sure serverless
  // bundles (e.g. Vercel) ship that folder.
  outputFileTracingIncludes: {
    "/**": ["./data/**/*"],
  },
  experimental: {
    // Room for project image uploads through the admin form (8 MB + form overhead).
    serverActions: { bodySizeLimit: "9mb" },
  },
};

export default nextConfig;
