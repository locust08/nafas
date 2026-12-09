# Direct request, 2026-12-09: monthly ESG posters

`/kelestarian` and `/en/kelestarian`:

- The three sample posters are replaced by 25 posters from the client's Google Drive folder, January to September 2026.
  January to August have three each; September has one; October to December were empty.
- Each month's card shows its first poster. Clicking it opens a larger view with swipe, arrows and dots.
- On phones the cards scroll in one row through every month. Wider screens page through three at a time.

New uploads to Drive do not appear by themselves: add the files under `public/sites/nafas/posters` and list them in
`src/lib/nafas/posters.ts`, then redeploy.

## Kerjaya gallery and benefit cards

- Gallery photos open in a full-size viewer (arrows, keys, close on outside click or Esc). Photo fills the box, no title.
- The five benefit cards no longer reuse gallery, banner or warehouse photos. Each has its own AI-generated image
  (DBee Nano Banana Pro) in `public/sites/nafas/career/perk-*.webp`. The people shown are not real staff.
