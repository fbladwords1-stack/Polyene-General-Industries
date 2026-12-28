import { dbEnabled, query } from "@/lib/db";

/** Serves files uploaded in the admin. An address never changes its content, so browsers and the CDN keep it. */
export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const m = /^([0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12})\.(webp|pdf)$/.exec((await params).file);
  if (!m || !dbEnabled) return new Response("Not found", { status: 404 });
  const [row] = await query<{ type: string; bytes: Buffer }>("SELECT type, bytes FROM polyene.media WHERE id = $1", [m[1]]);
  if (!row) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(row.bytes), {
    headers: { "Content-Type": row.type, "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable", "X-Content-Type-Options": "nosniff" },
  });
}
