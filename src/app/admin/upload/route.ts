import { randomUUID } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import sharp from "sharp";
import { getUser } from "@/lib/admin/auth";
import { sameSite } from "@/lib/admin/origin";
import { query } from "@/lib/db";

/** Vercel accepts request bodies up to 4.5 MB. */
const MAX = 4 * 1024 * 1024;
const fail = (message: string, status = 400) => NextResponse.json({ message }, { status });

/** Stores a photo (turned into WebP, at most 2400 px, hidden camera data removed) or a PDF. */
export async function POST(request: NextRequest) {
  const user = await getUser();
  if (!user) return fail("Please sign in again.", 401);
  if (!sameSite(request)) return fail("This upload was blocked.", 403);
  if (Number(request.headers.get("content-length") ?? 0) > MAX + 100_000) return fail("The file is larger than 4 MB.", 413);

  const file = (await request.formData().catch(() => null))?.get("file");
  if (!(file instanceof File) || !file.size) return fail("Please choose a file.");
  if (file.size > MAX) return fail("The file is larger than 4 MB.", 413);

  const input = Buffer.from(await file.arrayBuffer());
  const id = randomUUID();
  const name = file.name.slice(0, 200);
  const save = (type: string, bytes: Buffer, w: number | null, h: number | null) =>
    query("INSERT INTO polyene.media (id, name, type, bytes, width, height, author) VALUES ($1,$2,$3,$4,$5,$6,$7)", [id, name, type, bytes, w, h, user.name]);

  if (input.subarray(0, 5).toString("latin1") === "%PDF-") {
    await save("application/pdf", input, null, null);
    return NextResponse.json({ src: `/media/${id}.pdf`, name });
  }
  try {
    const image = sharp(input, { limitInputPixels: 80_000_000 });
    const { format } = await image.metadata();
    if (!["jpeg", "png", "webp", "avif", "heif"].includes(format)) return fail("Please use a JPG, PNG, WebP or PDF file.");
    const { data, info } = await image.rotate().resize({ width: 2400, height: 2400, fit: "inside", withoutEnlargement: true }).webp({ quality: 84 }).toBuffer({ resolveWithObject: true });
    await save("image/webp", data, info.width, info.height);
    return NextResponse.json({ src: `/media/${id}.webp`, width: info.width, height: info.height, name });
  } catch {
    return fail("This file could not be read. Please use a JPG, PNG, WebP or PDF file.");
  }
}
