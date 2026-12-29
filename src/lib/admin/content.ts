import "server-only";
import { createHash } from "node:crypto";
import { revalidatePath } from "next/cache";
import { defaults, type CollectionKey } from "@/lib/cms/defaults";
import { ensureSchema, query, tx } from "@/lib/db";
import { getPath } from "./schema";
import { undoChange } from "./undo";

export type Item = Record<string, unknown>;

/** Fingerprint of an item, so a save never overwrites someone else's newer change. */
export const fingerprint = (item: unknown) => createHash("sha256").update(JSON.stringify(item)).digest("hex").slice(0, 16);

const starting = (key: CollectionKey) => JSON.parse(JSON.stringify(defaults[key])) as Item[];

/** Pages and settings that came with a later version of the website are missing from an older save. */
function complete(key: CollectionKey, data: Item[] | undefined): Item[] {
  if (!data) return starting(key);
  if (key === "site") return [...data, ...starting(key).filter((x) => !data.some((d) => d.slug === x.slug))];
  return key === "settings" ? data.map((d) => ({ ...starting(key)[0], ...d })) : data;
}

/** An item as it will be once its changes are published. */
export const newest = (i: Item): Item => (i.pending as Item | undefined) ?? i;

export async function loadItems(key: CollectionKey): Promise<Item[]> {
  await ensureSchema();
  const [row] = await query<{ data: Item[] }>("SELECT data FROM polyene.content WHERE key = $1", [key]);
  return complete(key, row?.data);
}

/** Refreshes the public site after a change. */
function refresh() {
  revalidatePath("/", "layout");
  revalidatePath("/sitemap.xml");
  revalidatePath("/search-index.json");
}

/** Changes one collection as a single step and keeps the version before it in the history. */
export async function changeItems(key: CollectionKey, summary: string, author: string, change: (items: Item[]) => Item[] | string): Promise<string | null> {
  await ensureSchema();
  const error = await tx(async (c) => {
    await c.query("SELECT pg_advisory_xact_lock(hashtext($1))", [`polyene:${key}`]);
    const row = (await c.query("SELECT data FROM polyene.content WHERE key = $1", [key])).rows[0] as { data: Item[] } | undefined;
    const next = change(complete(key, row?.data));
    if (typeof next === "string") return next;
    if (next.some((x) => "order" in x)) next.forEach((x, i) => { x.order = i + 1; });
    await c.query("INSERT INTO polyene.revisions (key, summary, before, author) VALUES ($1,$2,$3,$4)", [key, summary, row ? JSON.stringify(row.data) : null, author]);
    await c.query("DELETE FROM polyene.revisions WHERE key = $1 AND id NOT IN (SELECT id FROM polyene.revisions WHERE key = $1 ORDER BY id DESC LIMIT 50)", [key]);
    await c.query(
      "INSERT INTO polyene.content (key, data, updated_by) VALUES ($1,$2,$3) ON CONFLICT (key) DO UPDATE SET data = $2, updated_by = $3, updated_at = now()",
      [key, JSON.stringify(next), author],
    );
    return null;
  });
  if (!error) refresh();
  return error;
}

export interface Revision { id: number; key: CollectionKey; summary: string; author: string; at: Date }
export async function listRevisions(limit = 60): Promise<Revision[]> {
  await ensureSchema();
  return query<Revision>("SELECT id, key, summary, author, at FROM polyene.revisions ORDER BY id DESC LIMIT $1", [limit]);
}

/** Takes back one change. Later changes to other items stay. */
export async function undoTo(id: number, author: string): Promise<string | null> {
  await ensureSchema();
  const [rev] = await query<{ key: CollectionKey; summary: string; before: Item[] | null }>("SELECT key, summary, before FROM polyene.revisions WHERE id = $1", [id]);
  if (!rev) return "This version is no longer in the history.";
  // What the list became with this change is what the next change started from.
  const [next] = await query<{ before: Item[] | null }>("SELECT before FROM polyene.revisions WHERE key = $1 AND id > $2 ORDER BY id LIMIT 1", [rev.key, id]);
  const before = complete(rev.key, rev.before ?? undefined);
  return changeItems(rev.key, `Undid "${rev.summary.replace(/^Undid "(.*)"$/, "$1")}"`, author, (now) => undoChange(before, next ? complete(rev.key, next.before ?? undefined) : now, now));
}

/** Every item of every list, with its place. */
export async function allItems(): Promise<{ key: CollectionKey; index: number; item: Item }[]> {
  await ensureSchema();
  const rows = await query<{ key: CollectionKey; data: Item[] }>("SELECT key, data FROM polyene.content");
  const saved = new Map(rows.map((r) => [r.key, r.data]));
  return (Object.keys(defaults) as CollectionKey[]).flatMap((key) => complete(key, saved.get(key)).map((item, index) => ({ key, index, item })));
}

/** The main photo of an item, whichever field holds it. */
export const itemPhoto = (i: Item) =>
  (getPath(i, "images.0.src") ?? getPath(i, "image.src") ?? getPath(i, "cover.src") ?? getPath(i, "logo.src")) as string | undefined;

export const itemTitle = (i: Item) =>
  String(i.year && i.title ? `${i.year}: ${i.title}` : ((i.section === "about" ? i.kicker : undefined) ?? i.name ?? i.title ?? i.question ?? "Item"));
