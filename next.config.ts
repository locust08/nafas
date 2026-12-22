import type { NextConfig } from "next";
import { siteRedirects } from "./src/lib/nafas/redirects";

const nextConfig: NextConfig = {
  allowedDevOrigins: ['127.0.0.1'],
  turbopack: { root: process.cwd() },
  devIndicators: false,
  output: "standalone",
  redirects: siteRedirects,
};

export default nextConfig;
