import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // Inlined at build time so server HTML and client render the same year
  env: { BUILD_YEAR: String(new Date().getFullYear()) },
};

export default nextConfig;
