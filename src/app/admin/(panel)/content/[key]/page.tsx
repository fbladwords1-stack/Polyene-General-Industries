import Link from "next/link";
import { notFound } from "next/navigation";
import { Eye, FileText, Image as ImageIcon, Pencil, Plus } from "lucide-react";
import { State, Tabs } from "@/components/admin/Bits";
import { LiveSearch } from "@/components/admin/LiveSearch";
import { Pick, Picks } from "@/components/admin/Picks";
import { RowMenu } from "@/components/admin/RowMenu";
import { SortHandle } from "@/components/admin/SortHandle";
import s from "@/components/admin/admin.module.css";
import { requireUser } from "@/lib/admin/auth";
import { codeOf } from "@/lib/admin/codes";
import { fingerprint, itemPhoto, itemTitle, loadItems, type Item } from "@/lib/admin/content";
import { otherNames } from "@/lib/admin/search";
import { createSearch } from "@/lib/search";
import { collectionDef, getPath, groupsFor, type CollectionDef } from "@/lib/admin/schema";
import { sectionsFor } from "@/lib/admin/sections";
import { viewsFor } from "@/lib/admin/views";
import { cx } from "@/lib/utils";
import { EditScreen } from "./EditScreen";

type Props = { params: Promise<{ key: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ params }: Props) {
  return { title: collectionDef((await params).key)?.label };
}

/** The short grey line under each title. */
const detail = (key: string, i: Item) =>
  String((key === "products" ? getPath(i, "specs.capacity") : key === "news" ? `${i.kind ?? "News"}, ${i.dateLabel}` : (i.sector ?? i.category ?? i.type ?? i.tagline ?? i.need ?? i.description)) ?? "").slice(0, 80);
const isOff = (i: Item) => i.status === "hidden" || i.hidden === true;
const photo = itemPhoto;
/** Plain img: thumbnails here may come from the database or the old photo host. */
const Thumb = ({ src }: { src?: string }) => (src ? <img src={src.replace(/([?&])w=\d+&h=\d+/, "$1w=160&h=120")} alt="" loading="lazy" className={s.thumb} /> : null);

const Large = ({ src }: { src?: string }) => (src ? <img src={src.replace(/([?&])w=\d+&h=\d+/, "$1w=560&h=360")} alt="" loading="lazy" /> : <ImageIcon size={28} aria-hidden="true" />);

/** What the buttons of one item send along. */
const atOf = (def: CollectionDef, item: Item, index: number) => ({ key: def.key, index, print: fingerprint(item), title: itemTitle(item) });

/** Edit button and menu of one item. */
function Actions({ def, item, index }: { def: CollectionDef; item: Item; index: number }) {
  const off = isOff(item);
  return <RowMenu at={atOf(def, item, index)} off={off} view={viewsFor(def.key, item)[0].path} pending={Boolean(item.pending)} photo={photo(item)?.replace(/([?&])w=\d+&h=\d+/, "$1w=160&h=120")} note={def.key === "products" ? codeOf(item) : def.one[0].toUpperCase() + def.one.slice(1)} />;
}

/** group: items with the same one can change places. Without it the item cannot be moved now. */
type Row = { item: Item; index: number; group?: string };
const sortData = (r: Row) => (r.group ? { "data-sort": r.group, "data-index": r.index, "data-print": fingerprint(r.item) } : {});
/** Columns between the name and the status. */
const columns: Record<string, [string, (i: Item) => unknown][]> = {
  products: [["Code", codeOf], ["Size", (i) => getPath(i, "specs.capacity")]],
  clients: [["Sector", (i) => i.sector]],
  faqs: [["Topic", (i) => i.category]],
  awards: [["Year", (i) => i.year], ["Given for", (i) => i.description]],
  milestones: [["Text", (i) => i.description]],
  downloads: [["Type", (i) => String(i.type)[0].toUpperCase() + String(i.type).slice(1)], ["File", (i) => (getPath(i, "file") ? "Ready" : "Coming soon")]],
};

/** Short values such as "100 L" stay on one line. */
const short = (v: unknown) => { const t = String(v ?? "").slice(0, 80); return t.length < 14 ? t.replace(/ /g, "\u00a0") : t; };

function Table({ def, rows, extra = [] }: { def: CollectionDef; rows: Row[]; extra?: [string, (i: Item) => unknown][] }) {
  const cols = [...extra, ...(columns[def.key] ?? [["Details", (i: Item) => detail(def.key, i)] as [string, (i: Item) => unknown]])];
  const used = cols.filter(([, get]) => rows.some((r) => get(r.item)));
  return (
    <table className={s.table}>
      <thead><tr><th>{def.one[0].toUpperCase() + def.one.slice(1)}</th>{used.map(([name]) => <th key={name}>{name}</th>)}<th>Status</th><th><span className="visually-hidden">Actions</span></th></tr></thead>
      <tbody>
        {rows.map(({ item, index, group }) => (
          <tr key={index} {...sortData({ item, index, group })} data-off={isOff(item)}>
            <td><div className={s.withPhoto}><Pick index={index} print={fingerprint(item)} title={itemTitle(item)} />{group && <SortHandle at={atOf(def, item, index)} />}<Thumb src={photo(item)} /><Link href={`/admin/content/${def.key}/${index}/`}>{itemTitle(item)}</Link></div></td>
            {used.map(([name, get]) => <td key={name} className={s.quiet}>{name === "Code" ? <span className={s.code}>{codeOf(item)}</span> : short(get(item))}</td>)}
            <td className={s.tight}><State off={isOff(item)} waiting={Boolean(item.pending)} /></td>
            <td className={s.tight}><Actions def={def} item={item} index={index} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Photo cards, for lists where the picture tells more than a row of text. */
function Cards({ def, rows, note, href, picks }: { def: CollectionDef; rows: Row[]; picks?: boolean; note: (i: Item) => string; href?: (i: Item) => string }) {
  return (
    <ul role="list" className={s.cards}>
      {rows.map(({ item, index, group }) => (
        <li key={index} {...sortData({ item, index, group })} className={s.card} data-off={isOff(item)}>
          <div className={s.cardPhoto}><Large src={photo(item)} /><State off={isOff(item)} waiting={Boolean(item.pending)} />{group && <SortHandle at={atOf(def, item, index)} />}{picks && <Pick index={index} print={fingerprint(item)} title={itemTitle(item)} />}</div>
          <div className={s.cardText}><h3><Link href={href?.(item) ?? `/admin/content/${def.key}/${index}/`}>{itemTitle(item)}</Link></h3><p className={s.muted}>{note(item)}</p></div>
          <Actions def={def} item={item} index={index} />
        </li>
      ))}
    </ul>
  );
}

/** Marks the rows of one group, so they can be moved among themselves. */
const sortable = (rows: Row[], group: string): Row[] => (rows.length > 1 ? rows.map((r) => ({ ...r, group })) : rows);

export default async function CollectionPage({ params, searchParams }: Props) {
  await requireUser();
  const def = collectionDef((await params).key);
  if (!def) notFound();
  const query = await searchParams;
  const one = (k: string) => (typeof query[k] === "string" ? (query[k] as string) : "");
  if (def.key === "settings") return <EditScreen def={def} index={0} />;
  if (["pages", "site", "legal"].includes(def.key)) return <PagesScreen only={one("group")} />;
  if (def.key === "lines") notFound();

  const q = one("q").trim(), show = one("show");
  const isProducts = def.key === "products";
  const [items, lines, names] = await Promise.all([loadItems(def.key), isProducts ? loadItems("lines") : [], q && isProducts ? otherNames() : []]);
  const every: Row[] = items.map((item, index) => ({ item, index }));
  const cat = lines.find((l) => l.slug === one("category"));
  const ofLine = (slug: unknown) => every.filter(({ item }) => item.line === slug);
  const lineName = (i: Item) => String(lines.find((l) => l.slug === i.line)?.name ?? "None");
  // Products follow the order of their categories, as on the website.
  const all = !isProducts ? (def.sortable ? sortable(every, def.key) : every) : cat ? sortable(ofLine(cat.slug), String(cat.slug)) : [...lines.flatMap((l) => sortable(ofLine(l.slug), String(l.slug))), ...every.filter(({ item }) => !lines.some((l) => l.slug === item.line))];
  const drafts = all.filter(({ item }) => isOff(item)).length;
  const low = q.toLowerCase();
  // Same rules as the other searches: sizes, small spelling mistakes and other names. The list keeps its order.
  const found = low ? createSearch(all.map((r) => ({ r, label: itemTitle(r.item), meta: `${detail(def.key, r.item)} ${isProducts ? `${lineName(r.item)} ${codeOf(r.item)} ${r.item.productCode ?? ""}` : ""}` })), names)(q) : null;
  const match = found && new Set(found.hits.map((h) => h.item.r));
  const shown = all
    .filter((r) => { const { item } = r; return (show === "draft" ? isOff(item) : show === "live" ? !isOff(item) : true) && (!match || match.has(r)); })
    // Moving only makes sense when the whole list is in view.
    .map((r) => (low || show ? { item: r.item, index: r.index } : r));
  const base = `/admin/content/${def.key}/`;
  const url = (next: Record<string, string>) => {
    const p = new URLSearchParams(Object.entries({ category: String(cat?.slug ?? ""), show, q, ...next }).filter(([, v]) => v));
    return p.size ? `${base}?${p}` : base;
  };
  const cats = collectionDef("lines")!;
  const add = cat ? `${base}new/?line=${cat.slug}` : `${base}new/`;
  return (
    <>
      <div className={s.head}>
        <div><h1>{def.label}</h1><p>{def.intro}</p></div>
        <div className={s.row}>
          {cat && <Link href={`/admin/content/lines/${lines.findIndex((l) => l === cat)}/`} className={s.btn}><Pencil size={16} aria-hidden="true" />Edit {String(cat.name)}</Link>}
          {isProducts && !cat && <Link href="/admin/content/lines/new/" className={s.btn}><Plus size={16} aria-hidden="true" />Add category</Link>}
          {def.editable && <Link href={add} className={cx(s.btn, s.primary)}><Plus size={16} aria-hidden="true" />Add {def.one}</Link>}
        </div>
      </div>
      {query.saved && <p className={cx(s.note, s.good)} role="status">{query.saved === "draft" ? "Saved as a draft. It is not on the website yet." : "Added. It is live on the website."}</p>}
      {query.deleted && <p className={cx(s.note, s.good)} role="status">Deleted. You can bring it back from History.</p>}

      {isProducts && !cat && !low && !show && (
        <section className={s.section}>
          <h2>Categories</h2>
          <Cards def={cats} rows={sortable(lines.map((item, index) => ({ item, index })), "lines")} href={(l) => `${base}?category=${l.slug}`} note={(l) => { const n = ofLine(l.slug).length; return `${n} ${n === 1 ? "product" : "products"}`; }} />
        </section>
      )}

      <section className={s.box} aria-label={def.label}>
        {isProducts && (
          <div className={s.bar}><Tabs label="Categories" tabs={[{ label: "All", href: url({ category: "" }), on: !cat, n: every.length }, ...lines.map((l) => ({ label: String(l.name), href: url({ category: String(l.slug) }), on: cat === l, n: ofLine(l.slug).length }))]} /></div>
        )}
        <div className={s.bar}>
          <Tabs label="Status" tabs={[{ label: "All", href: url({ show: "" }), on: !show, n: all.length }, { label: "Live", href: url({ show: "live" }), on: show === "live", n: all.length - drafts }, { label: "Drafts", href: url({ show: "draft" }), on: show === "draft", n: drafts }]} />
          <LiveSearch key={def.key} path={base} q={q} keep={{ category: String(cat?.slug ?? ""), show }} label={`Search ${def.label.toLowerCase()}`} placeholder={`Search ${def.label.toLowerCase()}`} />
          <span className="visually-hidden" role="status">{low ? `${shown.length} ${shown.length === 1 ? "result" : "results"}` : ""}</span>
        </div>
        {found?.fixed && shown.length > 0 && <p className={s.fixed}>Showing results for <strong>{found.fixed}</strong></p>}
        {!shown.length ? <p className={s.none}>{low ? "Nothing matches this search." : show === "draft" ? "No drafts." : `No ${def.label.toLowerCase()} yet.`}</p>
          : <Picks list={def.key} one={def.one} many={def.key === "faqs" ? "questions" : `${def.one}s`.replace(/ys$/, "ies")}>{def.key === "news" || def.key === "industries" ? <Cards picks def={def} rows={shown} note={(i) => detail(def.key, i)} />
          : <Table def={def} rows={shown} extra={isProducts && !cat ? [["Category", lineName]] : []} />}</Picks>}
      </section>
    </>
  );
}

/** Every page with its sections. A section opens its own form. */
async function PagesScreen({ only }: { only: string }) {
  const [site, pages, legal] = await Promise.all([loadItems("site"), loadItems("pages"), loadItems("legal")]);
  const list = (key: "site" | "pages" | "legal", items: Item[], keep: (i: Item) => boolean = () => true) =>
    items.flatMap((item, index) => {
      if (!keep(item)) return [];
      const sections = sectionsFor(groupsFor(collectionDef(key)!, item), item);
      return [{ href: `/admin/content/${key}/${index}/`, name: itemTitle(item), path: viewsFor(key, item)[0].path, sections, photo: sections.find((x) => x.photo)?.photo }];
    });
  const groups = [
    { id: "main", title: "Main pages", pages: list("site", site) },
    { id: "about", title: "About", pages: list("pages", pages, (i) => i.section === "about") },
    { id: "resources", title: "Resources", pages: list("pages", pages, (i) => i.section === "resources") },
    { id: "capabilities", title: "Capabilities (not in the website menu yet)", pages: list("pages", pages, (i) => i.section === "capabilities") },
    { id: "legal", title: "Legal", pages: list("legal", legal) },
  ].filter((g) => g.pages.length);
  const chosen = groups.find((g) => g.id === only);
  return (
    <>
      <div className={s.head}><div><h1>Pages</h1><p>Choose the section you want to change.</p></div></div>
      <div className={s.box}><div className={s.bar}><Tabs label="Page groups" tabs={[{ label: "All pages", href: "/admin/content/pages/", on: !chosen, n: groups.reduce((n, g) => n + g.pages.length, 0) }, ...groups.map((g) => ({ label: g.title.split(" (")[0], href: `/admin/content/pages/?group=${g.id}`, on: g === chosen, n: g.pages.length }))]} /></div></div>
      {(chosen ? [chosen] : groups).map((g) => (
        <section key={g.id} className={s.section}>
          <h2>{g.title}</h2>
          <ul role="list" className={s.pageCards}>
            {g.pages.map((c) => (
              <li key={c.href} className={s.pageCard}>
                <div className={s.pageTop}>
                  {c.photo ? <Large src={c.photo} /> : <span className={s.tile}><FileText size={20} aria-hidden="true" /></span>}
                  <div><h3><Link href={c.href}>{c.name}</Link></h3><p className={s.muted}>{c.sections.length} {c.sections.length === 1 ? "section" : "sections"}</p></div>
                  <div className={s.actions}>
                    <a href={c.path} target="_blank" className={cx(s.btn, s.icon)} aria-label={`View ${c.name} on the website`} data-tip="View on website"><Eye size={16} aria-hidden="true" /></a>
                    <Link href={c.href} className={cx(s.btn, s.icon)} aria-label={`Edit ${c.name}`} data-tip="Edit"><Pencil size={16} aria-hidden="true" /></Link>
                  </div>
                </div>
                <ul role="list" className={s.chips}>{c.sections.map((x) => <li key={x.id}><Link href={x.from?.href ?? `${c.href}?s=${x.id}`} data-tip={x.text ? x.text.slice(0, 90) : undefined}>{x.title}</Link></li>)}</ul>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
