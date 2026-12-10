# BugHerd #83, 2026-12-10

| Comment | Change |
|---|---|
| Image crop in pop up | Poster pop-up shows the whole poster. The Cloudflare build sets `object-fit: cover` inline, which `next dev` does not, so the rule now has `!important`. |
| Remove unnecessary year | Poster year tabs come from the posters that exist, so only 2026 shows. The 2025 report tab is unchanged. |

"update content 2025 n 2026": the 2025 ESG report PDFs on the site have the same file sizes as those in the Drive
folder. The folder has no 2025 posters.

Check image behaviour on the deployed site as well as locally: the two image runtimes differ.
