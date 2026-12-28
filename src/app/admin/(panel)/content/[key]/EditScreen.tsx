import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ActionForm } from "@/components/admin/ActionForm";
import { Editor } from "@/components/admin/Editor";
import s from "@/components/admin/admin.module.css";
import { codeOf } from "@/lib/admin/codes";
import { fingerprint, itemTitle, loadItems, type Item } from "@/lib/admin/content";
import { groupsFor, type CollectionDef } from "@/lib/admin/schema";
import { viewsFor } from "@/lib/admin/views";
import { deleteItem } from "../../../actions";

export async function EditScreen({ def, index, section, line }: { def: CollectionDef; index: number; section?: string; line?: string }) {
  const [items, lines, industries] = await Promise.all([loadItems(def.key), loadItems("lines"), loadItems("industries")]);
  const isNew = index === -1;
  const item: Item | undefined = isNew ? { ...def.blank, ...(def.key === "products" && line ? { line } : {}) } : items[index];
  if (!item) notFound();
  const print = fingerprint(item);
  const options = (list: Item[]) => list.map((x) => ({ value: String(x.slug), label: String(x.name) }));
  const title = isNew ? `Add a ${def.one}`.replace(/a (?=[aeiou])/, "an ") : def.key === "settings" ? def.label : itemTitle(item);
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
      <Editor key={`${def.key}${index}${line ?? ""}${section ?? ""}`} collection={def.key} index={index} print={print} groups={groupsFor(def, item)} initial={def.key === "products" ? { ...item, code: codeOf(item) } : item} editable={def.editable} sectioned={sectioned} open={section} view={isNew ? undefined : viewsFor(def.key, item)[0].path} choices={{ lines: options(lines), industries: options(industries) }}>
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
