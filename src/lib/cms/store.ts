import "server-only";
import { cache } from "react";
import { dbEnabled, query } from "@/lib/db";

/**
 * Content saved in the admin, one row per collection. Returns an empty object when there is
 * no database or nothing has been saved yet, so pages use the starting content in src/content.
 * If the database stops answering, the last content this server read is used. With none, it throws,
 * so old starting content never replaces what the team has saved.
 */
const memory = globalThis as unknown as { polyeneContent?: Record<string, unknown> };

export const getSavedContent = cache(async (): Promise<Record<string, unknown>> => {
  if (!dbEnabled) return {};
  try {
    const rows = await query<{ key: string; data: unknown }>("SELECT key, data FROM polyene.content");
    return (memory.polyeneContent = Object.fromEntries(rows.map((r) => [r.key, r.data])));
  } catch (e) {
    if ((e as { code?: string }).code === "42P01" || (e as { code?: string }).code === "3F000") return {}; // tables not created yet
    if (!memory.polyeneContent) throw e;
    console.error("[content] database not reachable, using the last content read", (e as Error).message);
    return memory.polyeneContent;
  }
});
