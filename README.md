# NAFAS Bajakimia Sdn Bhd — Astro + EmDash

Corporate website for NAFAS Bajakimia Sdn Bhd, built with [Astro](https://astro.build) and the [EmDash](https://github.com/emdash-cms/emdash) CMS on Cloudflare Workers (D1 database, R2 media storage). Ported from the Next.js site in `locust08/nafas`.

## Develop

```bash
npm install
npm run dev          # http://localhost:4321
npm run seed:local   # after the first page load: loads products, news, distributors, etc.
```

- Admin UI: <http://localhost:4321/_emdash/admin> (in dev, `/_emdash/api/setup/dev-bypass?redirect=/_emdash/admin` signs you in).
- `npm run seed:build` regenerates `seed/seed.json` from `seed/source/`.
- `npm run typecheck`, `npm run build`.

## Routes

BM at `/…`, English at `/en/…`: home, `tentang-kami`, `perkhidmatan`, `produk`, `produk/[kategori]`, `produk/[kategori]/[slug]`, `kelestarian`, `berita-media`, `berita-media/[slug]`, `pengedar`, `kerjaya`, `hubungi-kami`, plus `sitemap.xml`, `robots.txt` and `api/monthly-visitors`.

## Editable in the CMS

| Collection | Used on |
|---|---|
| Products, Product Categories | `/produk/**`, footer |
| News & Media | home, `/berita-media/**` |
| Distributors | `/pengedar` |
| Monthly Posters, Sustainability Reports | `/kelestarian` |
| Testimonials | product pages |

## Environment

Set as Worker vars/secrets (`wrangler secret put …`) or in `.env` locally:

- `NAFAS_SITE_URL` — canonical origin for `sitemap.xml`.
- `NAFAS_WHATSAPP_NUMBER` — digits only; enables the WhatsApp button.
- `NAFAS_MONTHLY_VISITORS_ENDPOINT` — returns `{"month":"YYYY-MM","count":123}`.

## Deploy

```bash
npx wrangler d1 create nafas-bajakimia-site   # put the database_id into wrangler.jsonc
npx wrangler r2 bucket create nafas-bajakimia-media
npm run deploy
```

Then open `/_emdash/admin`, finish setup, and load the seed content.
