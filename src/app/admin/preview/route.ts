import { draftMode } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { getUser } from "@/lib/admin/auth";
import { sameSite } from "@/lib/admin/origin";

/** Only pages of this website. */
const pageOf = (raw: string | null) => (raw && /^\/(?![/\\])[\w\-/]*$/.test(raw) ? raw : "/");
const go = (path: string) => new NextResponse(null, { status: 303, headers: { Location: path, "Cache-Control": "no-store" } });

/** Opens a page with drafts and changes that are saved for later. Only for signed-in people. */
export async function GET(request: NextRequest) {
  if (!(await getUser())) return go("/admin/login/");
  (await draftMode()).enable();
  return go(pageOf(request.nextUrl.searchParams.get("to")));
}

/** Back to the website as visitors see it. */
export async function POST(request: NextRequest) {
  if (!sameSite(request)) return new NextResponse(null, { status: 403 });
  (await draftMode()).disable();
  return go(pageOf(request.nextUrl.searchParams.get("to")));
}
