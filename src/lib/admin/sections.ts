import { blockDefs, getPath, type Field, type Group } from "./schema";

/** One part of a page, edited on its own. Shared by the page list and the edit screen. */
export interface Section {
  /** Used in the address, e.g. ?s=who-we-are */
  id: string;
  title: string;
  /** What it says now, shortened. */
  text: string;
  photo?: string;
  fields: Field[];
  /** Set when the section is a row of a list, so it can be moved and removed. */
  row?: { list: string; index: number };
  /** Set when the content comes from its own list in the menu. */
  from?: { href: string; label: string };
}

type Obj = Record<string, unknown>;
const AUTO: Record<string, { href: string; label: string }> = {
  timeline: { href: "/admin/content/milestones/", label: "Legacy timeline" },
  awards: { href: "/admin/content/awards/", label: "Awards" },
  clients: { href: "/admin/content/clients/", label: "Clients" },
  faqs: { href: "/admin/content/faqs/", label: "FAQs" },
  downloads: { href: "/admin/content/downloads/", label: "Downloads" },
};

const words = (v: unknown): string => {
  if (typeof v === "string") return v.replace(/\*/g, "").replace(/\s+/g, " ").trim();
  if (Array.isArray(v)) return v.map(words).find(Boolean) ?? "";
  if (v && typeof v === "object") return words((v as Obj).title ?? (v as Obj).label ?? (v as Obj).name ?? (v as Obj).from ?? (v as Obj).word);
  return "";
};
const short = (t: string) => (t.length > 110 ? `${t.slice(0, 107).trimEnd()}...` : t);

function describe(fields: Field[], value: unknown) {
  const shown = fields.filter((f) => !["image", "images", "checkbox", "select", "slug"].includes(f.type) && !/(^|\.)(heading|kicker)$/.test(f.name));
  // The heading says most about a section, so it comes first.
  const main = shown.find((f) => /(^|\.)title$/.test(f.name));
  const text = [main, ...shown].map((f) => (f ? words(getPath(value, f.name)) : "")).find(Boolean) ?? "";
  const photo = fields.filter((f) => f.type === "image").map((f) => getPath(value, f.name ? `${f.name}.src` : "src")).find((x) => typeof x === "string") as string | undefined;
  return { text: short(text), photo };
}

/** A group that is only a list of sections opens as one section per row. */
export const sectionList = (g: Group) => (g.fields.length === 1 && (g.fields[0].type === "blocks" || g.fields[0].item === "section") ? g.fields[0] : undefined);

export function sectionsFor(groups: Group[], item: Obj): Section[] {
  return groups.flatMap((g): Section[] => {
    const f = sectionList(g);
    if (!f) return [{ id: g.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), title: g.title, fields: g.fields, ...describe(g.fields, item) }];
    return ((getPath(item, f.name) as Obj[]) ?? []).map((v, index) => {
      const block = f.type === "blocks" ? blockDefs[String(v.type)] : undefined;
      const fields = f.fields ?? block?.fields ?? [];
      const from = block?.auto ? AUTO[String(v.type)] : undefined;
      return {
        id: `${f.name}-${index + 1}`, title: words(v.heading) || block?.label || `Section ${index + 1}`, fields, row: { list: f.name, index }, from,
        ...(from ? { text: `Filled from the ${from.label} list` } : describe(fields, v)),
      };
    });
  });
}
