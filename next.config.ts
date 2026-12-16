import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets the development review server use its own folder (NEXT_DIST_DIR=.next-dev)
  // so it can run beside a local production preview. Defaults to `.next`.
  distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default nextConfig;
