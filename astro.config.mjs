import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import { d1, r2 } from "@emdash-cms/cloudflare";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";
import emdash from "emdash/astro";
import { fileURLToPath } from "node:url";

const shim = (file) => fileURLToPath(new URL(`./src/shims/${file}`, import.meta.url));

export default defineConfig({
	output: "server",
	adapter: cloudflare(),
	// Bahasa Melayu is the default (unprefixed) locale; English lives under /en.
	i18n: {
		defaultLocale: "ms",
		locales: ["ms", "en"],
		routing: { prefixDefaultLocale: false },
	},
	fonts: [
		{ provider: fontProviders.google(), name: "Open Sans", cssVariable: "--font-body", weights: ["300 800"], styles: ["normal", "italic"] },
		{ provider: fontProviders.google(), name: "Tomorrow", cssVariable: "--font-heading", weights: [400, 500, 600, 700] },
		{ provider: fontProviders.google(), name: "Raleway", cssVariable: "--font-circular", weights: [400, 700] },
	],
	integrations: [
		react(),
		emdash({
			database: d1({ binding: "DB", session: "auto", coalesce: true }),
			storage: r2({ binding: "MEDIA" }),
		}),
	],
	vite: {
		plugins: [tailwindcss()],
		resolve: {
			alias: [
				{ find: /^next\/link$/, replacement: shim("next-link.tsx") },
				{ find: /^next\/image$/, replacement: shim("next-image.tsx") },
				{ find: /^next\/navigation$/, replacement: shim("next-navigation.ts") },
				{ find: /^server-only$/, replacement: shim("server-only.ts") },
				{ find: /^@\//, replacement: fileURLToPath(new URL("./src/", import.meta.url)) },
			],
		},
	},
	devToolbar: { enabled: false },
});
