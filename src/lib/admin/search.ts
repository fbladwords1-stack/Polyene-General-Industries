import "server-only";
import type { User } from "./auth";
import { codeOf } from "./codes";
import { allItems, itemTitle } from "./content";
import { listEnquiries } from "./enquiries";
import { collectionDef } from "./schema";

export interface Hit { title: string; note: string; href: string }

/** Finds enquiries and website content. A match in the title counts more than one in the text. */
export async function searchAdmin(q: string, role: User["role"]): Promise<{ people: Hit[]; content: Hit[] }> {
  const low = q.toLowerCase();
  if (!low) return { people: [], content: [] };
  const [items, enquiries] = await Promise.all([allItems(), role === "admin" ? listEnquiries({ q }, 1) : null]);
  const content = items
    .map((x) => {
      const title = x.key === "settings" ? "Contact details" : itemTitle(x.item), code = x.key === "products" ? codeOf(x.item) : "";
      const rank = `${title} ${code}`.toLowerCase().includes(low) ? 0 : JSON.stringify(x.item).toLowerCase().includes(low) ? 1 : 2;
      return { rank, title, note: [collectionDef(x.key)?.label, code].filter(Boolean).join(", "), href: x.key === "settings" ? "/admin/content/settings/" : `/admin/content/${x.key}/${x.index}/` };
    })
    .filter((x) => x.rank < 2).sort((a, b) => a.rank - b.rank).slice(0, 40)
    .map(({ title, note, href }) => ({ title, note, href }));
  return { people: (enquiries?.rows ?? []).slice(0, 8).map((e) => ({ title: e.name, note: e.product ?? "Contact form", href: `/admin/enquiries/${e.id}/` })), content };
}
