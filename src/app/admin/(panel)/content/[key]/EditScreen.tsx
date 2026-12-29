import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ActionForm } from "@/components/admin/ActionForm";
import { Editor } from "@/components/admin/Editor";
import s from "@/components/admin/admin.module.css";
import { codeOf } from "@/lib/admin/codes";
import { fingerprint, itemTitle, loadItems, newest, type Item } from "@/lib/admin/content";
import { groupsFor, type CollectionDef } from "@/lib/admin/schema";
import { viewsFor } from "@/lib/admin/views";
import { slugify } from "@/lib/utils";
import { deleteItem } from "../../../actions";

/** The same words and photos under a new name. Codes and the page address must be its own. */
function copyOf({ order: _o, hidden: _h, status: _s, code: _c, productCode: _p, ...item }: Item): Item {
  const field = ["name", "title", "question"].find((k) => typeof item[k] === "string")!;
  const name = `${item[field]} copy`;
  return { ...item, [field]: name, ...(item.slug ? { slug: slugify(name) } : {}) };
}

export async function EditScreen({ def, index, section, line, copy }: { def: CollectionDef; index: number; section?: string; line?: string; copy?: number }) {
  const [items, lines, industries] = await Promise.all([loadItems(def.key), loadItems("lines"), loadItems("industries")]);
  const isNew = index === -1;
  const source = copy === undefined ? undefined : items[copy];
  const stored: Item | undefined = !isNew ? items[index] : source ? copyOf(newest(source)) : { ...def.blank, ...(def.key === "products" && line ? { line } : {}) };
  if (!stored) notFound();
  const print = fingerprint(stored), item = newest(stored);
  const options = (list: Item[]) => list.map((x) => ({ value: String(x.slug), label: String(x.name) }));
  const title = source ? `Copy of ${itemTitle(source)}` : isNew ? `Add a ${def.one}`.replace(/a (?=[aeiou])/, "an ") : def.key === "settings" ? def.label : itemTitle(item);
  const sectioned = ["site", "pages", "legal"].includes(def.key);
  const back = def.key === "lines" ? { key: "products", label: "Products" } : def.key === "site" || def.key === "legal" ? { key: "pages", label: "Pages" } : def;
  return (
    <>
      <div>
        {def.key !== "settings" && <Link href={`/admin/content/${back.key}/`} className={s.back}><ArrowLeft size={16} aria-hidden="true" />{back.label}</Link>}
        <div className={s.head}>
          <div><h1>{title}</h1>{def.key === "settings" ? <p>{def.intro}</p> : sectioned && <p>Open a section, change it, then save.</p>}</div>
        </div>
      </div>
      <Editor key={`${def.key}${index}${line ?? ""}${section ?? ""}${copy ?? ""}`} collection={def.key} index={index} print={print} groups={groupsFor(def, item)} initial={def.key === "products" && !source ? { ...item, code: codeOf(item) } : item} pending={item !== stored} editable={def.editable} sectioned={sectioned} open={section} view={isNew ? undefined : viewsFor(def.key, item)[0].path} choices={{ lines: options(lines), industries: options(industries) }}>
        {!isNew && def.editable && (
          <section className={s.panel}>
            <h2>Delete</h2>
            <p className={s.muted}>It disappears from the website. You can bring it back from History.</p>
            <ActionForm action={deleteItem} hidden={{ key: def.key, index, print, title: itemTitle(item) }} submit={`Delete ${def.one}`} tone="danger" confirm={`Delete "${itemTitle(item)}"?`} />
          </section>
        )}
      </Editor>
    </>
  );
}
