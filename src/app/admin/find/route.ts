import { NextResponse } from "next/server";
import { getUser } from "@/lib/admin/auth";
import { otherNames, searchDocs } from "@/lib/admin/search";

/** Data for the search box in the admin. Loaded once, so results show while typing. Only for signed-in people. */
export async function GET() {
  const user = await getUser();
  const headers = { "Cache-Control": "private, no-store" };
  if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401, headers });
  const [items, names] = await Promise.all([searchDocs(user.role), otherNames()]);
  return NextResponse.json({ items, names }, { headers });
}
