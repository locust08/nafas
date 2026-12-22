// Used by next.config.ts (next dev/build) and vite.config.ts (Cloudflare build): vinext's inline
// nextConfig replaces next.config.ts, so redirects must be passed to both.
// BugHerd #92: blend products renamed from Urea to AS/AC; keep the old links working.
export async function siteRedirects() {
  return ['', '/en'].flatMap((locale) => [
    { source: `${locale}/produk/baja-campuran/urea-mop`, destination: `${locale}/produk/baja-campuran/as-ac-mop`, permanent: true },
    { source: `${locale}/produk/baja-campuran/urea-phosphate-rock-mop`, destination: `${locale}/produk/baja-campuran/as-ac-phosphate-rock-mop`, permanent: true },
  ]);
}
