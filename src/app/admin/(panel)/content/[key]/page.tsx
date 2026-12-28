import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowUp, ExternalLink, Eye, EyeOff, Pencil, Plus, Trash2, Upload } from "lucide-react";
import { ActionForm } from "@/components/admin/ActionForm";
import s from "@/components/admin/admin.module.css";
import { requireUser } from "@/lib/admin/auth";
import { fingerprint, itemTitle, loadItems, type Item } from "@/lib/admin/content";
import { collectionDef, getPath, groupsFor, type CollectionDef } from "@/lib/admin/schema";
import { sectionsFor } from "@/lib/admin/sections";
import { viewsFor } from "@/lib/admin/views";
import { cx } from "@/lib/utils";
import { deleteItem, moveItem, toggleDraft } from "../../../actions";
import { EditScreen } from "./EditScreen";

type Props = { params: Promise<{ key: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ params }: Props) {
  return { title: collectionDef((await params).key)?.label };
}

/** The short grey line under each title. */
const detail = (key: string, i: Item) =>
  String((key === "products" ? getPath(i, "specs.capacity") : key === "news" ? `${i.kind ?? "News"}, ${i.dateLabel}` : (i.sector ?? i.category ?? i.type ?? i.tagline ?? i.need ?? i.description)) ?? "").slice(0, 80);
const isOff = (i: Item) => i.status === "hidden" || i.hidden === true;
const photo = (i: Item) => (getPath(i, "images.0.src") ?? getPath(i, "image.src") ?? getPath(i, "cover.src") ?? getPath(i, "logo.src")) as string | undefined;
/** Plain img: thumbnails here may come from the database or the old photo host. */
const Thumb = ({ src }: { src?: string }) => (src ? <img src={src.replace(/([?&])w=\d+&h=\d+/, "$1w=160&h=120")} alt="" loading="lazy" className={s.thumb} /> : null);

/** Show, edit, draft, delete and move buttons of one item. before and after are the places to swap with. */
function Actions({ def, item, index, before, after }: { def: CollectionDef; item: Item; index: number; before?: number; after?: number }) {
  const title = itemTitle(item), off = isOff(item);
  const at = { key: def.key, index, print: fingerprint(item), title };
  return (
    <div className={s.actions}>
      {!off && <a href={viewsFor(def.key, item)[0].path} target="_blank" className={cx(s.btn, s.icon)} aria-label={`View ${title} on the website`} title="View on website"><Eye size={16} aria-hidden="true" /></a>}
      <Link href={`/admin/content/${def.key}/${index}/`} className={cx(s.btn, s.icon)} aria-label={`Edit ${title}`} title="Edit"><Pencil size={16} aria-hidden="true" /></Link>
      <ActionForm action={toggleDraft} hidden={{ ...at, hide: off ? 0 : 1 }} submit={off ? <Upload size={16} aria-hidden="true" /> : <EyeOff size={16} aria-hidden="true" />} label={off ? `Publish ${title}` : `Move ${title} to draft`} tone="icon" />
      <ActionForm action={deleteItem} hidden={at} submit={<Trash2 size={16} aria-hidden="true" />} label={`Delete ${title}`} confirm={`Delete "${title}"?`} float />
      {(before !== undefined || after !== undefined) && (
        <>
          <ActionForm action={moveItem} hidden={{ ...at, to: before ?? -1 }} submit={<ArrowUp size={16} aria-hidden="true" />} label={`Move ${title} up`} tone="icon" disabled={before === undefined} />
          <ActionForm action={moveItem} hidden={{ ...at, to: after ?? -1 }} submit={<ArrowDown size={16} aria-hidden="true" />} label={`Move ${title} down`} tone="icon" disabled={after === undefined} />
        </>
      )}
    </div>
  );
}

type Row = { item: Item; index: number };
function Items({ def, rows, sort }: { def: CollectionDef; rows: Row[]; sort: boolean }) {
  return (
    <ul role="list" className={s.items}>
      {rows.map(({ item, index }, n) => (
        <li key={index} className={s.entry} data-off={isOff(item)}>
          <Thumb src={photo(item)} />
          <div className={s.entryText}><Link href={`/admin/content/${def.key}/${index}/`}>{itemTitle(item)}</Link><small>{detail(def.key, item)}</small></div>
          {isOff(item) && <span className={s.tag} data-s="new">Draft</span>}
          <Actions def={def} item={item} index={index} before={sort ? rows[n - 1]?.index : undefined} after={sort ? rows[n + 1]?.index : undefined} />
        </li>
      ))}
    </ul>
  );
}

export default async function CollectionPage({ params, searchParams }: Props) {
  await requireUser();
  const def = collectionDef((await params).key);
  if (!def) notFound();
  const query = await searchParams;
  if (def.key === "settings") return <EditScreen def={def} index={0} />;
  if (["pages", "site", "legal"].includes(def.key)) return <PagesScreen />;
  if (def.key === "lines") notFound();

  const q = typeof query.q === "string" ? query.q.toLowerCase().trim() : "";
  const [items, lines] = await Promise.all([loadItems(def.key), def.key === "products" ? loadItems("lines") : []]);
  const all = items.map((item, index) => ({ item, index }));
  const line = (i: Item) => String(lines.find((l) => l.slug === i.line)?.name ?? "");
  const shown = q ? all.filter(({ item }) => `${itemTitle(item)} ${detail(def.key, item)} ${line(item)}`.toLowerCase().includes(q)) : all;
  const cats = collectionDef("lines")!;
  return (
    <>
      <div className={s.head}>
        <div><h1>{def.label}</h1><p>{def.intro}</p></div>
        <div className={s.row}>
          {def.key === "products" && <Link href="/admin/content/lines/new/" className={s.btn}><Plus size={16} aria-hidden="true" />Add category</Link>}
          {def.editable && <Link href={`/admin/content/${def.key}/new/`} className={cx(s.btn, s.primary)}><Plus size={16} aria-hidden="true" />Add {def.one}</Link>}
        </div>
      </div>
      {query.saved && <p className={cx(s.note, s.good)} role="status">{query.saved === "draft" ? "Saved as a draft. It is not on the website yet." : "Added. It is live on the website."}</p>}
      {query.deleted && <p className={cx(s.note, s.good)} role="status">Deleted. You can bring it back from History.</p>}
      <div className={s.stack}>
        {items.length > 8 && (
          <form className={s.filters} role="search"><input key={q} name="q" type="search" defaultValue={q} placeholder={`Search ${def.label.toLowerCase()}`} aria-label={`Search ${def.label.toLowerCase()}`} className={s.input} /><button type="submit" className={s.btn}>Search</button></form>
        )}
        {def.key === "products" && !q ? lines.map((l, n) => {
          const own = all.filter(({ item }) => item.line === l.slug);
          return (
            <details key={String(l.slug)} className={s.cat} open={n === 0 || query.open === l.slug}>
              <summary><Thumb src={photo(l)} /><h2>{String(l.name)}</h2>{isOff(l) && <span className={s.tag} data-s="new">Draft</span>}<span className={s.muted}>{own.length} {own.length === 1 ? "product" : "products"}</span></summary>
              <div className={s.catTools}>
                <Link href={`/admin/content/products/new/?line=${l.slug}`} className={s.btn} aria-label={`Add a product to ${l.name}`}><Plus size={16} aria-hidden="true" />Add</Link>
                <Actions def={cats} item={l} index={n} before={n ? n - 1 : undefined} after={n < lines.length - 1 ? n + 1 : undefined} />
              </div>
              {own.length > 0 && <Items def={def} rows={own} sort />}
            </details>
          );
        }) : shown.length ? <Items def={def} rows={shown} sort={Boolean(def.sortable) && !q} /> : <p className={s.panel}>{q ? "Nothing matches this search." : `No ${def.label.toLowerCase()} yet.`}</p>}
      </div>
    </>
  );
}

/** Every page with its sections. A section opens its own form. */
async function PagesScreen() {
  const [site, pages, legal] = await Promise.all([loadItems("site"), loadItems("pages"), loadItems("legal")]);
  const list = (key: "site" | "pages" | "legal", items: Item[], keep: (i: Item) => boolean = () => true) =>
    items.flatMap((item, index) => {
      if (!keep(item)) return [];
      const sections = sectionsFor(groupsFor(collectionDef(key)!, item), item);
      return [{ href: `/admin/content/${key}/${index}/`, name: itemTitle(item), path: viewsFor(key, item)[0].path, sections, photo: sections.find((x) => x.photo)?.photo }];
    });
  const groups = [
    { title: "Main pages", pages: list("site", site) },
    { title: "About", pages: list("pages", pages, (i) => i.section === "about") },
    { title: "Resources", pages: list("pages", pages, (i) => i.section === "resources") },
    { title: "Capabilities (not in the website menu yet)", pages: list("pages", pages, (i) => i.section === "capabilities") },
    { title: "Legal", pages: list("legal", legal) },
  ];
  return (
    <>
      <div className={s.head}><div><h1>Pages</h1><p>Open a page, then choose the section to change.</p></div></div>
      {groups.filter((g) => g.pages.length).map((g) => (
        <section key={g.title} className={s.section}>
          <h2>{g.title}</h2>
          {g.pages.map((c) => (
            <details key={c.href} className={s.cat} name="pages">
              <summary><Thumb src={c.photo} /><h3>{c.name}</h3><span className={s.muted}>{c.sections.length} {c.sections.length === 1 ? "section" : "sections"}</span></summary>
              <ul role="list" className={s.items}>
                {c.sections.map((x) => (
                  <li key={x.id} className={cx(s.entry, s.wholeRow)}>
                    <Thumb src={x.photo} />
                    <div className={s.entryText}><Link href={x.from?.href ?? `${c.href}?s=${x.id}`}>{x.title}</Link><small>{x.text || "Empty"}</small></div>
                    <Pencil size={16} aria-hidden="true" />
                  </li>
                ))}
              </ul>
              <div className={s.catTools}>
                {g.title !== "Main pages" && <Link href={c.href} className={s.btn}><Plus size={16} aria-hidden="true" />Add or move sections</Link>}
                <a href={c.path} target="_blank" className={s.btn}><ExternalLink size={16} aria-hidden="true" />View on website</a>
              </div>
            </details>
          ))}
        </section>
      ))}
    </>
  );
}
