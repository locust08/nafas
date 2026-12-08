import type { APIRoute } from "astro";
import { getArticles, getCategories, getProducts } from "@/lib/cms";

// Every BM page with its /en counterpart, linked as hreflang alternates.
export const GET: APIRoute = async ({ url }) => {
	const origin = process.env.NAFAS_SITE_URL ? new URL(process.env.NAFAS_SITE_URL).origin : url.origin;
	const [categories, products, articles] = await Promise.all([getCategories("ms"), getProducts("ms"), getArticles("ms")]);
	const paths = [
		"/", "/tentang-kami", "/perkhidmatan", "/produk", "/kelestarian", "/berita-media", "/kerjaya", "/pengedar", "/hubungi-kami",
		...categories.map((c) => `/produk/${c.slug}`),
		...products.map((p) => `/produk/${p.category}/${p.slug}`),
		...articles.map((a) => `/berita-media/${a.slug}`),
	];
	const entry = (loc: string, bm: string, en: string) =>
		`<url><loc>${loc}</loc><xhtml:link rel="alternate" hreflang="ms-MY" href="${bm}"/><xhtml:link rel="alternate" hreflang="en-MY" href="${en}"/></url>`;
	const urls = paths.flatMap((path) => {
		const bm = new URL(path, origin).href;
		const en = new URL("/en" + (path === "/" ? "" : path), origin).href;
		return [entry(bm, bm, en), entry(en, bm, en)];
	});
	const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join("")}</urlset>\n`;
	return new Response(xml, { headers: { "Content-Type": "application/xml" } });
};
