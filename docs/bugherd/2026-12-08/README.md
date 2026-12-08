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

## Second round

| Task | Page | Change |
|---|---|---|
| #80, #81 | `/pengedar`, `/en/pengedar` | Original banner photo extended 550px to the left; the #75 shift and fade are removed |
| #82 | all pages | Footer no longer fades in on scroll (this was the "background animation" that #77 meant) |
| Direct request | `/kerjaya`, `/en/kerjaya` | Original banner photo extended 400px to the left; the shift and fade are removed |

The extensions were outpainted with Nano Banana Pro on DBee, with the original pixels composited back over the
result apart from a blend strip at the left edge. On the Kerjaya extension the foreground leaves were also moved
down to stay clear of the text.

Known limit: between 1024px and 1439px the Kerjaya photo is zoomed 10% to keep leaves off the text, and the person
on the far right is cut off.

## Footer corners (direct request)

On `/kerjaya` and `/en/kerjaya` the footer overlaps the testimonial section by 30px, so that section's colour shows
behind the rounded corners.
