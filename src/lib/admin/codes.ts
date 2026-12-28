import "server-only";
import { defaults } from "@/lib/cms/defaults";
import type { Item } from "./content";

/** First letters of the short codes. A new category uses the start of its own address. */
const PREFIX: Record<string, string> = { "jerry-cans": "JC", barrels: "BR", "wide-mouth-containers": "WM", polysharps: "PS", "polychute-system": "PC", polyfloat: "PF", closures: "CL" };
const prefixOf = (line: unknown) => PREFIX[String(line)] ?? String(line ?? "").split("-").map((w) => w[0]).join("").slice(0, 3).toUpperCase().padEnd(2, "X");
const idOf = (i: Item) => `${i.line}/${i.slug}`;

/** The products the website started with, numbered in their first order, so a code never moves with the list. */
const first = new Map<string, string>();
const used = new Map<string, number>();
for (const p of defaults.products as unknown as Item[]) {
  const n = (used.get(String(p.line)) ?? 0) + 1;
  used.set(String(p.line), n);
  first.set(idOf(p), `${prefixOf(p.line)}-${String(n).padStart(2, "0")}`);
}

/** Short code of a product, for the team. Polyene's own long code is a field of its own. */
export const codeOf = (i: Item): string => String(i.code || first.get(idOf(i)) || "");

/** The next free code of a category. */
export function nextCode(line: unknown, items: Item[]): string {
  const taken = new Set([...first.values(), ...items.map(codeOf)]);
  for (let n = 1; ; n++) {
    const code = `${prefixOf(line)}-${String(n).padStart(2, "0")}`;
    if (!taken.has(code)) return code;
  }
}
