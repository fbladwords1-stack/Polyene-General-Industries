import "server-only";
import { cache } from "react";
import { dbEnabled, ensureSchema, query } from "@/lib/db";
import { STATUSES, type Status } from "./status";

export interface Enquiry {
  id: number; type: "quote" | "contact"; status: Status; created_at: Date;
  product: string | null; quantity: string | null; city: string | null; name: string; company: string | null;
  phone: string; email: string; message: string | null;
}
export type NewEnquiry = { type: "quote" | "contact"; name: string; phone: string; email: string } &
  Partial<Record<"product" | "quantity" | "city" | "company" | "message", string>>;

/** Never throws: if the database is down the enquiry email still goes out. */
export async function saveEnquiry(e: NewEnquiry): Promise<boolean> {
  if (!dbEnabled) return false;
  try {
    await ensureSchema();
    await query(
      "INSERT INTO polyene.enquiries (type, product, quantity, city, name, company, phone, email, message) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)",
      [e.type, e.product || null, e.quantity || null, e.city || null, e.name, e.company || null, e.phone, e.email, e.message || null],
    );
    return true;
  } catch (error) {
    console.error("[enquiry] could not be saved", error);
    return false;
  }
}

export interface Filter { q?: string; status?: string; type?: string }
const PAGE = 25;

function where(f: Filter): { sql: string; params: string[] } {
  const parts: string[] = [];
  const params: string[] = [];
  if (f.status && STATUSES.some((s) => s.value === f.status)) parts.push(`status = $${params.push(f.status)}`);
  if (f.type === "quote" || f.type === "contact") parts.push(`type = $${params.push(f.type)}`);
  if (f.q) {
    const n = params.push(`%${f.q.slice(0, 100).replace(/[\\%_]/g, "\\$&")}%`);
    parts.push(`concat_ws(' ', name, company, email, phone, product, city, message) ILIKE $${n}`);
  }
  return { sql: parts.length ? `WHERE ${parts.join(" AND ")}` : "", params };
}

export async function listEnquiries(f: Filter, page: number) {
  await ensureSchema();
  const w = where(f);
  const [rows, [{ n }]] = await Promise.all([
    query<Enquiry>(`SELECT * FROM polyene.enquiries ${w.sql} ORDER BY created_at DESC, id DESC LIMIT ${PAGE} OFFSET ${(page - 1) * PAGE}`, w.params),
    query<{ n: number }>(`SELECT count(*)::int AS n FROM polyene.enquiries ${w.sql}`, w.params),
  ]);
  return { rows, total: n, pages: Math.max(1, Math.ceil(n / PAGE)) };
}

/** How many enquiries each status has, inside the same search. */
export async function statusCounts({ q, type }: Filter): Promise<Record<string, number>> {
  await ensureSchema();
  const w = where({ q, type });
  const rows = await query<{ status: string; n: number }>(`SELECT status, count(*)::int AS n FROM polyene.enquiries ${w.sql} GROUP BY status`, w.params);
  return Object.fromEntries(rows.map((r) => [r.status, r.n]));
}

export async function allEnquiries(f: Filter): Promise<Enquiry[]> {
  await ensureSchema();
  const w = where(f);
  return query<Enquiry>(`SELECT * FROM polyene.enquiries ${w.sql} ORDER BY created_at DESC, id DESC`, w.params);
}

export async function getEnquiry(id: number) {
  await ensureSchema();
  const [row] = await query<Enquiry>("SELECT * FROM polyene.enquiries WHERE id = $1", [id]);
  if (!row) return null;
  const notes = await query<{ id: number; author: string; body: string; at: Date }>("SELECT * FROM polyene.enquiry_notes WHERE enquiry_id = $1 ORDER BY id", [id]);
  return { ...row, notes };
}

/** Every status with its number. Read once per page, for the menu, the top bar and the dashboard. */
export const enquiryCounts = cache(() => statusCounts({}));

/** Days and weeks in Indian time, with 0 where nothing came in, and the products people ask for most. */
export async function enquiryTrends() {
  await ensureSchema();
  const series = (unit: "day" | "week", back: number) => query<{ label: string; n: number }>(
    `WITH this AS (SELECT date_trunc('${unit}', now() AT TIME ZONE 'Asia/Kolkata') AS t)
     SELECT to_char(g, 'FMDD Mon') AS label, count(e.id)::int AS n
     FROM this, generate_series(this.t - interval '${back} ${unit}s', this.t, interval '1 ${unit}') AS g
     LEFT JOIN polyene.enquiries e ON e.created_at AT TIME ZONE 'Asia/Kolkata' >= g AND e.created_at AT TIME ZONE 'Asia/Kolkata' < g + interval '1 ${unit}'
     GROUP BY g ORDER BY g`);
  const [days, weeks, products] = await Promise.all([
    series("day", 59), series("week", 23),
    query<{ product: string; n: number }>(
      "SELECT product, count(*)::int AS n FROM polyene.enquiries WHERE product IS NOT NULL AND created_at > now() - interval '90 days' GROUP BY product ORDER BY n DESC, product LIMIT 5"),
  ]);
  return { days, weeks, products };
}
