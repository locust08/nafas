# BugHerd run - 22 Dec 2026 (project 545453)

| Task | Page | Change | Verified (local dev) |
|------|------|--------|----------------------|
| #91 | /produk and the 7 category pages, BM and EN | Shared product banner replaced with the client's artwork from Drive: Rectangle 315.png (field) and Rectangle 316.png (bags), converted to webp. Bags sit bottom-right as in the client mockup Group 1000001817.jpg. Banner height now follows the copy so text does not run over the bags. | All 16 pages return 200 and use the new files. Baja Tunggal compared with the mockup at 1920 px and checked at 1280, 800 and 375 px. |
| #92 | /produk/baja-campuran, /en/produk/baja-campuran | "Urea + MOP" is now "AS/AC + MOP"; "Urea + Phosphate Rock + MOP" is now "AS/AC + Phosphate Rock + MOP". Addresses changed to as-ac-mop and as-ac-phosphate-rock-mop; the old ones redirect (308). | Names on listing and detail pages, all 4 redirects. "Urea" elsewhere (Baja Tunggal, Tentang Kami) unchanged. |

Notes
- Scope (all product pages, both blends, address change) chosen by the user.
- Old files category-background.png and category-bags.png are no longer used; left in the repo.
- The supplied bag artwork contains spelling errors ("POSTASH", "MOOO AMMONIUM"); used as supplied.
- The first deploy returned 404 for the old #92 addresses: the inline nextConfig in vite.config.ts replaces next.config.ts in the Cloudflare build. The rules now live in src/lib/nafas/redirects.ts and are passed to both configs.
