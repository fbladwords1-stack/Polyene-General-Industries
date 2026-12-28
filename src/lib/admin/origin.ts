import type { NextRequest } from "next/server";

/** True when the request comes from a page of this site. */
export function sameSite(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  return Boolean(origin && URL.canParse(origin) && new URL(origin).host === host);
}
