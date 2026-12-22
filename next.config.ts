import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ['127.0.0.1'],
  turbopack: { root: process.cwd() },
  devIndicators: false,
  output: "standalone",
  // BugHerd #92: blend products renamed from Urea to AS/AC; keep the old links working.
  async redirects() {
    return ['', '/en'].flatMap((locale) => [
      { source: `${locale}/produk/baja-campuran/urea-mop`, destination: `${locale}/produk/baja-campuran/as-ac-mop`, permanent: true },
      { source: `${locale}/produk/baja-campuran/urea-phosphate-rock-mop`, destination: `${locale}/produk/baja-campuran/as-ac-phosphate-rock-mop`, permanent: true },
    ]);
  },
};

export default nextConfig;
