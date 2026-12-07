# BugHerd feedback, 2026-12-07 (Nafas, project 545453)

Kerjaya page, `/kerjaya` and `/en/kerjaya`.

| Tasks | Change |
|---|---|
| #58, #59, #66, #74 | Banner: no text shadow, grey description, photo shifted right, button not clipped on tablet |
| #60, #72 | Video removed; gallery takes its place |
| #61, #62, #73 | Gallery grid in justified rows with captions; sample note removed |
| #63, #71 | Perk cards in the slanted "Sasaran Kami" style with images and icons |
| #64, #70 | Testimonials as a card carousel with side portraits |
| #67 | EN testimonial wording updated |
| #65, #68 | Vacancies section removed; hero button opens the contact page |
| #69 | "Fill Up the Missing Piece" removed on BM and EN |

## Open items

- `public/sites/nafas/career/person-1.jpg` to `person-6.jpg` are AI-generated placeholders, not the staff
  named beside them. Replace them with real photos, in testimonial order.
- Gallery captions, the testimonial intro (EN) and perk card photos are not yet approved by the client.
- EN pages were edited by hand; `scripts/generate-english.mjs` was not run.

## Verification

Checked in the browser at desktop, tablet and mobile widths: no console errors, no horizontal scroll.
ESLint and TypeScript pass for the changed source files.
