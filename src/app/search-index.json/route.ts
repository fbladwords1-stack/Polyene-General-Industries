import { getSiteText } from "@/lib/cms/fetchers";
import { buildSearchIndex } from "@/lib/searchIndex";

/** Data for the site search. The browser asks for it when someone is about to search. Refreshed after each change in the admin. */
export const dynamic = "force-static";

export async function GET() {
  const [items, { names }] = await Promise.all([buildSearchIndex(), getSiteText("search")]);
  return Response.json({ items, names }, { headers: { "X-Robots-Tag": "noindex" } });
}
