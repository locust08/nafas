import type { APIRoute } from "astro";
import { getMonthlyVisitors } from "@/lib/nafas/visitors";

export const GET: APIRoute = async () => {
	const visitors = await getMonthlyVisitors();
	return Response.json(visitors ?? { month: null, count: null }, { headers: { "Cache-Control": "no-store" } });
};
