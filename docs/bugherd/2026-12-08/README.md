# BugHerd feedback, 2026-12-08 (Nafas, project 545453)

| Task | Page | Change |
|---|---|---|
| #75 | `/pengedar`, `/en/pengedar` | Banner photo shifted right with a soft left fade (768px and wider) |
| #76 | `/kerjaya`, `/en/kerjaya` | Perk card delays follow the column, so each row starts together; none on mobile |
| #77 | `/kerjaya`, `/en/kerjaya` | Testimonial section no longer fades in on scroll (our reading of "background animation") |
| #78 | `/kerjaya`, `/en/kerjaya` | Banner height matches other pages on tablet and mobile, with tighter copy |
| #79 | `/kerjaya`, `/en/kerjaya` | Pagination dots reduced to 8px (active 10px) |

## Verification

Banner height and button visibility measured from 320px to 1512px wide, BM and EN. Pengedar banner checked at
1280px and 1920px. No console errors; ESLint and TypeScript pass for the changed source files.
