# BugHerd run - 18 Dec 2026 (project 545453)

| Task | Page | Change | Verified (local dev) |
|------|------|--------|----------------------|
| #90 | /berita-media, /en/berita-media | Media Coverage cards: AI-generated images replaced with the article's own photo (og/lead image of each linked article). Berita Harian: article lead photo (960x654). Sinar Harian: article photo with the outlet's blurred letterbox bars cropped off and soft side margins added so outer faces are not clipped. MalaysiaGazette: launch-event photo (downscaled from 2560 wide). Astro AWANI: article image (only 590x400 is published; not upscaled). Card crop changed from 116% width / 280 px to 100% width / 240 px (180 px on phones) so faces stay inside the card. | All four cards checked at 1440 px, ~630 px and 375 px: faces visible, no overlay over faces (the white fade only covers the bottom 40% below the faces). |

Notes
- Images are third-party press photos taken from the linked articles, as the client asked; credit stays with the outlet via the "Baca di <outlet>" link.
- Old AI images left in public/sites/nafas/news/ unused.
- Follow-up from the user: removed the Gold Award card ("Pengiktirafan Kecemerlangan Operasi") from the News & Media listing. Its article page and home-page mention were left as they are. The News tab now shows its empty-state message.
