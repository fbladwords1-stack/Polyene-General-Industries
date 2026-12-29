import "server-only";
import { createSearch, type Doc, type OtherName } from "@/lib/search";
import type { User } from "./auth";
import { codeOf } from "./codes";
import { allItems, itemPhoto, itemTitle, loadItems, newest } from "./content";
import { listEnquiries } from "./enquiries";
import { MENU } from "./menu";
import { collectionDef, collections, getPath } from "./schema";

export interface Hit { title: string; note: string; href: string; photo?: string }
/** One thing the admin search can find. */
export interface AdminDoc extends Doc { label: string; meta: string; href: string; photo?: string }

/** Words inside an item, without links, file names and switches. */
function wordsIn(v: unknown): string {
  if (typeof v === "string") return /^(\/|https?:|#)/.test(v) ? "" : v;
  if (Array.isArray(v)) return v.map(wordsIn).join(" ");
  if (!v || typeof v !== "object") return "";
  return Object.entries(v).filter(([k]) => !["slug", "href", "src", "file", "art", "alt", "icon", "id", "status", "pending"].includes(k)).map(([, x]) => wordsIn(x)).join(" ");
}

/** The words people use for Polyene's products, edited in Pages, Search words. */
export async function otherNames(): Promise<OtherName[]> {
  const item = (await loadItems("site")).find((x) => x.slug === "search");
  return ((item && (newest(item).names as OtherName[] | undefined)) ?? []).filter((n) => n?.word && n?.means);
}

/** Screens, actions and all website content this person may open. */
export async function searchDocs(role: User["role"]): Promise<AdminDoc[]> {
  const items = await allItems();
  const lines = new Map(items.filter((x) => x.key === "lines").map((x) => [x.item.slug, String(x.item.name)]));
  const content = items.map(({ key, index, item: saved }): AdminDoc => {
    const item = newest(saved), off = saved.hidden === true || saved.status === "hidden";
    const about = key === "products" ? [lines.get(item.line), codeOf(item), item.productCode, getPath(item, "specs.capacity")] : [key === "settings" ? "Screen" : collectionDef(key)?.label];
    return {
      label: key === "settings" ? "Contact details" : itemTitle(item),
      meta: [...about, off ? "Draft" : saved.pending ? "Changes waiting" : ""].filter(Boolean).join(", "),
      text: item.slug === "search" ? "" : wordsIn(item).replace(/\s+/g, " ").slice(0, 1500), photo: itemPhoto(item),
      href: key === "settings" ? "/admin/content/settings/" : `/admin/content/${key}/${index}/`,
    };
  });
  const screens = MENU.flatMap((g) => g.items).filter((p) => (!p.admin || role === "admin") && p.href !== "/admin/content/settings/").map((p): AdminDoc => ({ label: p.label, meta: "Screen", href: p.href }));
  const add = collections.filter((c) => c.editable).map((c): AdminDoc => ({ label: `Add ${c.one}`, meta: "New", href: `/admin/content/${c.key}/new/` }));
  return [...screens, ...content, ...add];
}

/** Customer requests by name, company, phone, product or message. Only admins see them. */
export async function searchPeople(q: string, role: User["role"], limit = 8): Promise<Hit[]> {
  if (!q || role !== "admin") return [];
  return (await listEnquiries({ q }, 1)).rows.slice(0, limit).map((e) => ({ title: e.name, note: [e.product ?? "Contact form", e.company].filter(Boolean).join(", "), href: `/admin/enquiries/${e.id}/` }));
}

/** Everything for the search page. */
export async function searchAdmin(q: string, role: User["role"]) {
  if (!q) return { people: [], content: [], near: false, fixed: undefined };
  const [docs, names, people] = await Promise.all([searchDocs(role), otherNames(), searchPeople(q, role)]);
  const { hits, near, fixed } = createSearch(docs, names)(q);
  const list = [...new Set([...near.slice(0, 6), ...hits.map((h) => h.item)])];
  return { people, fixed: near.length ? undefined : fixed, near: near.length > 0, content: list.slice(0, 40).map((x): Hit => ({ title: x.label, note: x.meta, href: x.href, photo: x.photo })) };
}
