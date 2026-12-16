import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets the development review server use its own folder (NEXT_DIST_DIR=.next-dev)
  // so it can run beside a local production preview. Defaults to `.next`.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Dynamic social previews read the logo inside the deployed route function.
  outputFileTracingIncludes: {
    "/projects/*/opengraph-image": ["./src/components/seo/huh-social.png"],
  },
};

export default nextConfig;
