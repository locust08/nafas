import type { APIRoute } from "astro";

export const GET: APIRoute = ({ url }) =>
	new Response(`User-agent: *\nAllow: /\nDisallow: /_emdash/\nSitemap: ${new URL("/sitemap.xml", url).href}\n`, { headers: { "Content-Type": "text/plain" } });
