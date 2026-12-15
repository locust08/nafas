# BugHerd round, 15 Dec 2026

| Task | Page | Change | Verified |
|---|---|---|---|
| #54 | `/kelestarian` | Report year tab centred again, like the poster year tabs (`bugherd-fixes.css`). | Desktop 1366: tab centre 676 = poster tab centre 676. EN mobile 375: centred, no horizontal overflow. |
| #84 | `/produk/*` | Real product photos from the client Drive folder replace the shared stock bag. 23 of 38 products have a photo; the other 15 show a neutral green placeholder tile (`public/sites/nafas/products/placeholder.svg`). Sebatian 45 and 65 also show the 1 kg pack as a second image. Premium Care photos not used (no copy or specs on site). Map in `src/lib/nafas/product-photos.ts`. Product specs already matched the client copy doc (checked all 38). Nexbooster source photo is only 600x400. | Cards and detail galleries on BM and EN, mobile 375 no overflow, `npm run build`. |
| #85 | `/berita-media`, `/en/berita-media` | Listing split into tabs All, News, Media Coverage, Events, Blog with counts, Pengedar-style underline tabs. Newest first, undated last. Four external links under Media Coverage (Berita Harian 3 Sep 2026, Sinar Harian 18 May 2026, MalaysiaGazette 2 Aug 2025, Astro AWANI) with site photos as card images, opening in a new tab. Gold Award article under News. Events and Blog show an empty-state message. Data in `src/lib/nafas/news-items.ts`. | BM desktop tab counts, filtering, empty state; EN mobile. |

Open: Astro AWANI blocks automated reading, so its headline comes from the link text and it has no date or summary. Ask client for the date.
