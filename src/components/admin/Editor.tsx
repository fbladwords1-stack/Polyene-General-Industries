"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, useTransition } from "react";
import { ArrowDown, ArrowUp, ChevronUp, ExternalLink, Eye, Pencil, Plus, Trash2 } from "lucide-react";
import { saveItem, settlePending, type Result, type SaveAs } from "@/app/admin/actions";
import { addableBlocks, blockDefs, getPath, setPath, type Errors, type Field, type Group, type Option } from "@/lib/admin/schema";
import { sectionList, sectionsFor, type Section } from "@/lib/admin/sections";
import { cx, slugify } from "@/lib/utils";
import { Library } from "./Library";
import { TagInput } from "./TagInput";
import { Words } from "./Words";
import s from "./admin.module.css";

type Obj = Record<string, unknown>;
type Choices = Record<"lines" | "industries", Option[]>;
interface Shared { errors: Errors; choices: Choices; isNew: boolean }

interface Props {
  collection: string; index: number; print: string; groups: Group[]; initial: Obj; choices: Choices;
  /** Drafts are allowed. */
  editable: boolean;
  /** Pages open as a list of sections, one open at a time. */
  sectioned: boolean;
  /** Section to open first. */
  open?: string;
  /** Address of this item on the website. */
  view?: string;
  /** Changes are saved, but the website still shows the version before them. */
  pending?: boolean;
  /** Shown under the save buttons. */
  children?: React.ReactNode;
}

/** Codes, addresses and numbers: no clean-up and no spelling hints. */
const EXACT = /code|email|phone|youtube|href|url/i;
const hiddenNow = (o: Obj) => o.hidden === true || o.status === "hidden";

/** Draws the form described in lib/admin/schema.ts and saves it as one item. */
export function Editor({ collection, index, print: firstPrint, groups, initial, choices, editable, sectioned, open: first, view, pending = false, children }: Props) {
  const formId = useId();
  const [off, setOff] = useState(hiddenNow(initial));
  const [later, setLater] = useState(pending);
  const [print, setPrint] = useState(firstPrint);
  const [data, setData] = useState<Obj>(initial);
  /** The last saved version, for "Undo changes". */
  const [kept, setKept] = useState<Obj>(initial);
  const [result, setResult] = useState<Result>({});
  const [changed, setChanged] = useState(false);
  const [saving, start] = useTransition();
  const sections = sectionsFor(groups, data);
  const [open, setOpen] = useState<string | undefined>(sections.some((x) => x.id === first) ? first : sections[0]?.id);
  const isNew = index === -1;
  const errors = result.errors ?? {};

  useEffect(() => {
    if (!changed) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [changed]);

  const update = (next: Obj) => {
    // The page address follows the name until the first save.
    const from = (o: Obj) => slugify(String(o.name ?? o.title ?? ""));
    if (isNew && groups[0].fields.some((f) => f.type === "slug") && (!data.slug || data.slug === from(data)) && next.slug === data.slug) next = { ...next, slug: from(next) };
    setData(next);
    setChanged(true);
    if (result.ok) setResult({});
  };

  const save = (as: SaveAs, then?: (ok: boolean) => void) => start(async () => {
    const r = await saveItem(collection, index, print, data, as);
    then?.(!r?.error);
    // A new item redirects to the list, so there is no answer here.
    setResult(r ?? {});
    if (r?.print) setPrint(r.print);
    // An emptied short code gets a new one while saving.
    if (r?.code) { const { code } = r; setData((d) => ({ ...d, code })); }
    if (!r?.error) { setChanged(false); setKept(r?.code ? { ...data, code: r.code } : data); if (r) { setLater(as === "later" && !off); if (as !== "later") setOff(as === "draft"); } return; }
    const bad = Object.keys(r.errors ?? {});
    const at = sections.find((x) => bad.some((b) => (x.row ? b.startsWith(`${x.row.list}.${x.row.index}.`) : x.fields.some((f) => b === f.name || b.startsWith(`${f.name}.`)))));
    if (at) setOpen(at.id);
    requestAnimationFrame(() => document.querySelector<HTMLElement>("[aria-invalid='true'], [data-bad]")?.scrollIntoView({ block: "center" }));
  });

  /** Drafts and waiting changes on the real page. New words are saved first, without publishing them. */
  const preview = () => {
    const url = `/admin/preview/?to=${view}`;
    if (!changed) { window.open(url, "_blank"); return; }
    // Opened at once, as browsers block a window that opens after a wait.
    const tab = window.open("", "_blank");
    save(off ? "draft" : "later", (ok) => { if (ok && tab) tab.location.href = url; else tab?.close(); });
  };
  const drop = () => start(async () => {
    const d = new FormData();
    for (const [k, v] of Object.entries({ key: collection, index, print, title: String(initial.name ?? initial.title ?? initial.question ?? "this item"), drop: 1 })) d.set(k, String(v));
    const r = await settlePending({}, d);
    if (r.error) setResult(r); else location.reload();
  });

  const show = (id: string | undefined) => {
    setOpen(id);
    if (id) requestAnimationFrame(() => document.getElementById(`sec-${id}`)?.scrollIntoView({ block: "nearest" }));
  };
  const shared = { errors, choices, isNew };
  const listOf = (name: string) => (getPath(data, name) as Obj[] | undefined) ?? [];
  const swap = (list: string, a: number, b: number) => {
    const n = [...listOf(list)];
    [n[a], n[b]] = [n[b], n[a]];
    update(setPath(data, list, n));
    if (open === `${list}-${a + 1}`) setOpen(`${list}-${b + 1}`);
    else if (open === `${list}-${b + 1}`) setOpen(`${list}-${a + 1}`);
  };
  const adding = groups.map(sectionList).find(Boolean);

  const body = (x: Section) => {
    if (x.from) return <p className={s.muted}>This part fills itself. Change it in <Link href={x.from.href}>{x.from.label}</Link>.</p>;
    if (!x.row) return <Fields fields={x.fields} value={data} onChange={update} at="" shared={shared} />;
    const { list, index: i } = x.row;
    return <Fields fields={x.fields} value={listOf(list)[i]} at={`${list}.${i}.`} shared={shared} onChange={(v) => update(setPath(data, list, listOf(list).map((o, k) => (k === i ? v : o))))} />;
  };

  const parts = sectioned
    ? sections.map((x) => ({ id: x.id, title: x.title, on: open === x.id, go: () => { setOpen(x.id); requestAnimationFrame(() => document.getElementById(`sec-${x.id}`)?.scrollIntoView({ block: "start" })); } }))
    : groups.map((g, i) => ({ id: String(i), title: g.title, on: false, go: () => { const el = document.getElementById(`part-${i}`) as HTMLDetailsElement | null; if (el) { el.open = true; el.scrollIntoView({ block: "start" }); } } }));

  return (
    <div className={s.edit}>
    <form id={formId} className={s.stack} noValidate onSubmit={(e) => { e.preventDefault(); save("live"); }}>
      {sectioned ? (
        <div className={s.secs}>
          {sections.map((x, n) => {
            const on = open === x.id, row = x.row, last = row ? listOf(row.list).length - 1 : 0;
            return (
              <section key={x.id} id={`sec-${x.id}`} className={s.sec} data-open={on}>
                <div className={s.secHead}>
                  <h2><button type="button" aria-expanded={on} aria-controls={`body-${x.id}`} onClick={() => show(on ? undefined : x.id)}>
                    {x.photo ? <img src={x.photo.replace(/([?&])w=\d+&h=\d+/, "$1w=160&h=120")} alt="" className={s.thumb} /> : <i className={s.num} aria-hidden="true">{n + 1}</i>}
                    <span>{x.title}<small>{x.text || "Empty"}</small></span>
                    {on ? <ChevronUp size={18} aria-hidden="true" /> : <Pencil size={16} aria-hidden="true" />}
                  </button></h2>
                  {row && (
                    <div className={s.actions}>
                      <button type="button" className={cx(s.btn, s.icon)} disabled={row.index === 0} aria-label={`Move ${x.title} up`} data-tip="Move up" onClick={() => swap(row.list, row.index, row.index - 1)}><ArrowUp size={16} aria-hidden="true" /></button>
                      <button type="button" className={cx(s.btn, s.icon)} disabled={row.index === last} aria-label={`Move ${x.title} down`} data-tip="Move down" onClick={() => swap(row.list, row.index, row.index + 1)}><ArrowDown size={16} aria-hidden="true" /></button>
                      <button type="button" className={cx(s.btn, s.icon, s.danger)} aria-label={`Remove ${x.title}`} data-tip="Remove" onClick={() => { update(setPath(data, row.list, listOf(row.list).filter((_, k) => k !== row.index))); setOpen(undefined); }}><Trash2 size={16} aria-hidden="true" /></button>
                    </div>
                  )}
                </div>
                {/* Closed sections stay in the page, so an upload that is still running is not lost. */}
                <div id={`body-${x.id}`} className={s.secBody} hidden={!on}>{body(x)}</div>
              </section>
            );
          })}
          {adding && <AddSection blocks={adding.type === "blocks"} onAdd={(v) => { const n = [...listOf(adding.name), v]; update(setPath(data, adding.name, n)); show(`${adding.name}-${n.length}`); }} />}
        </div>
      ) : groups.map((g, i) => (
        <details key={g.title} id={`part-${i}`} className={cx(s.panel, s.fold)} open={!g.title.startsWith("Google")}>
          <summary><h2>{g.title}</h2></summary>
          <Fields fields={g.fields} value={data} onChange={update} at="" shared={shared} />
        </details>
      ))}
    </form>
      <aside className={s.aside} aria-label="Save">
        <section className={cx(s.panel, s.saveCard)}>
          <div className={s.saveHead}><h2>{isNew ? "New" : "Status"}</h2><span className={s.tag} data-s={isNew || off || later ? "draft" : "live"}>{isNew ? "Not saved yet" : off ? "Draft" : later ? "Changes waiting" : "Live"}</span></div>
          <p aria-live="polite" className={result.error ? s.bad : s.muted}>{result.error ?? result.ok ?? (changed ? "You have unsaved changes." : isNew ? "Fill in the form, then publish." : off ? "Not on the website." : later ? "The website shows the old version until you publish." : "On the website now.")}</p>
          <div className={s.saveButtons}>
            <button type="submit" form={formId} className={cx(s.btn, s.primary)} disabled={saving}>{saving ? "Saving" : isNew || off ? "Publish" : later ? "Publish changes" : "Save and publish"}</button>
            {!isNew && !off && changed && <button type="button" className={s.btn} disabled={saving} onClick={() => save("later")}>Save for later</button>}
            {view && (changed || later || off) && <button type="button" className={s.btn} disabled={saving} onClick={preview}><Eye size={16} aria-hidden="true" />Preview</button>}
            {editable && (isNew || off || !changed) && <button type="button" className={s.btn} disabled={saving} onClick={() => save("draft")}>{isNew || off ? "Save as draft" : "Move to draft"}</button>}
            {changed && !isNew && <button type="button" className={s.btn} disabled={saving} onClick={() => { setData(kept); setChanged(false); setResult({}); }}>Undo changes</button>}
            {later && !changed && <button type="button" className={cx(s.btn, s.danger)} disabled={saving} onClick={drop}>Remove these changes</button>}
            {view && !off && !later && !changed && <a href={view} target="_blank" className={cx(s.btn, s.viewLink)}><ExternalLink size={16} aria-hidden="true" />View on website</a>}
          </div>
        </section>
        {parts.length > 1 && (
          <nav className={cx(s.panel, s.parts)} aria-label="Parts of this form">
            <h2>{sectioned ? "Sections" : "In this form"}</h2>
            <ul role="list">{parts.map((x, i) => <li key={x.id}><button type="button" aria-current={x.on ? "true" : undefined} onClick={x.go}><i aria-hidden="true">{i + 1}</i>{x.title}</button></li>)}</ul>
          </nav>
        )}
        {children}
      </aside>
    </div>
  );
}

function AddSection({ blocks, onAdd }: { blocks: boolean; onAdd: (v: Obj) => void }) {
  const [kind, setKind] = useState(addableBlocks[0]);
  return (
    <div className={s.row}>
      {blocks && <select className={s.input} aria-label="Type of section" value={kind} onChange={(e) => setKind(e.target.value)}>{addableBlocks.map((k) => <option key={k} value={k}>{blockDefs[k].label}</option>)}</select>}
      <button type="button" className={s.btn} onClick={() => onAdd(blocks ? { type: kind } : {})}><Plus size={16} aria-hidden="true" />Add section</button>
    </div>
  );
}

function Fields({ fields, value, onChange, at, shared }: { fields: Field[]; value: Obj; onChange: (v: Obj) => void; at: string; shared: Shared }) {
  return (
    <div className={s.grid}>
      {fields.map((f) => (
        <FieldView key={f.name || "src"} f={f} value={getPath(value, f.name)} path={at + (f.name || "src")} shared={shared} onChange={(v) => onChange(setPath(value, f.name, v))} />
      ))}
    </div>
  );
}

function FieldView({ f, value, onChange, path, shared }: { f: Field; value: unknown; onChange: (v: unknown) => void; path: string; shared: Shared }) {
  const id = useId();
  const error = shared.errors[path];
  const wrap = cx(s.field, f.half && s.half);
  const say = (error || f.help) ? `${id}-help` : undefined;
  const help = say && <small id={say} className={error ? s.bad : undefined} data-bad={error ? "" : undefined}>{error ?? f.help}</small>;
  const input = { id, className: s.input, "aria-describedby": say, "aria-invalid": error ? (true as const) : undefined, "aria-required": f.required || undefined };
  const label = <label htmlFor={id}>{f.label}{f.required ? "" : <span className={s.muted}> (optional)</span>}</label>;
  const options = f.options ?? (f.optionsFrom ? shared.choices[f.optionsFrom] : []);
  const str = typeof value === "string" ? value : "";
  const arr = Array.isArray(value) ? value : [];

  switch (f.type) {
    case "checkbox":
      return <div className={wrap}><label className={s.check}><input type="checkbox" checked={value === true} onChange={(e) => onChange(e.target.checked)} />{f.label}</label>{help}</div>;
    case "select":
      return (
        <div className={wrap}>{label}
          <select {...input} value={str} onChange={(e) => onChange(e.target.value || undefined)}>
            {(!f.required || !str) && <option value="">{f.required ? "Please choose" : "None"}</option>}
            {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>{help}
        </div>
      );
    case "multiselect":
      return (
        <fieldset className={s.set}><legend>{f.label}</legend>
          <div className={s.checks}>{options.map((o) => (
            <label key={o.value} className={s.check}><input type="checkbox" checked={arr.includes(o.value)} onChange={(e) => onChange(e.target.checked ? [...arr, o.value] : arr.filter((x) => x !== o.value))} />{o.label}</label>
          ))}</div>{help}
        </fieldset>
      );
    case "textarea":
      return <div className={wrap}>{label}<Words kind="text" field={input} value={str} onChange={onChange} />{help}</div>;
    case "lines":
      return <div className={wrap}>{label}<Words kind="list" field={input} value={arr.join("\n")} onChange={(v) => onChange(v.split("\n"))} />{help}</div>;
    case "tags":
      return <div className={wrap}>{label}<TagInput id={id} tags={arr as string[]} onChange={onChange} describedBy={say} />{help}</div>;
    case "paragraphs":
      return <Rows f={f} rows={arr} onChange={onChange} blank="" error={error} help={help} one="paragraph" render={(v, set, i) => <Words kind="paragraphs" field={{ className: s.input, "aria-label": `Paragraph ${i + 1}` }} value={String(v)} onChange={set} onSplit={(parts) => { onChange([...arr.slice(0, i), ...parts, ...arr.slice(i + 1)]); return () => onChange(arr); }} />} />;
    case "objects":
      return <Rows f={f} rows={arr} onChange={onChange} blank={{}} help={help} one={f.item ?? "row"} render={(v, set, i) => <Fields fields={f.fields!} value={v as Obj} onChange={set} at={`${path}.${i}.`} shared={shared} />} />;
    case "image":
      return <div className={wrap}><span className={s.label}>{f.label}{f.required ? "" : <span className={s.muted}> (optional)</span>}</span><Photo value={value as Obj | undefined} onChange={onChange} error={error ?? shared.errors[`${path}.alt`]} />{f.help && <small>{f.help}</small>}</div>;
    case "images":
      return <Rows f={f} rows={arr} onChange={onChange} help={help} blank={{}} one="photo" render={(v, set) => <Photo value={v as Obj} onChange={(x) => set(x ?? {})} />} />;
    case "file":
      return (
        <div className={wrap}>{label}
          <input {...input} value={str} placeholder="Upload a PDF, or paste a link" onChange={(e) => onChange(e.target.value)} />
          <Upload accept="application/pdf" text={str ? "Replace with a new PDF" : "Upload a PDF"} onDone={(r) => onChange(r.src)} />
          {help ?? <small>Up to 4 MB. For a larger file, paste a link to it.</small>}
        </div>
      );
    default: {
      if (f.type === "text" && !EXACT.test(f.name)) return <div className={wrap}>{label}<Words kind="line" field={input} value={str} onChange={onChange} />{help}</div>;
      const locked = f.type === "slug" && !shared.isNew;
      return (
        <div className={wrap}>{label}
          <input {...input} type={f.type === "number" ? "number" : f.type === "date" ? "date" : "text"} min={f.type === "number" ? 0 : undefined} step={f.type === "number" ? "any" : undefined} readOnly={locked}
            value={value === undefined || value === null ? "" : String(value)} onChange={(e) => onChange(e.target.value)} />
          {help}
        </div>
      );
    }
  }
}

interface RowsProps {
  f: Field; rows: unknown[]; onChange: (v: unknown[]) => void; one: string; blank?: unknown; error?: string; help?: React.ReactNode;
  render: (v: unknown, set: (v: unknown) => void, i: number) => React.ReactNode;
}

/** A list whose rows can be added, moved and removed. */
function Rows({ f, rows, onChange, one, blank, help, render }: RowsProps) {
  const swap = (a: number, b: number) => { const n = [...rows]; [n[a], n[b]] = [n[b], n[a]]; onChange(n); };
  return (
    <fieldset className={s.set}>
      <legend>{f.label}</legend>
      {rows.map((v, i) => {
        const title = `${one[0].toUpperCase()}${one.slice(1)} ${i + 1}`;
        return (
          <div key={i} className={s.item}>
            <div className={s.itemHead}>
              <strong>{title}</strong>
              <div className={s.row}>
                <button type="button" className={cx(s.btn, s.icon)} disabled={i === 0} aria-label={`Move ${title} up`} onClick={() => swap(i, i - 1)}><ArrowUp size={16} aria-hidden="true" /></button>
                <button type="button" className={cx(s.btn, s.icon)} disabled={i === rows.length - 1} aria-label={`Move ${title} down`} onClick={() => swap(i, i + 1)}><ArrowDown size={16} aria-hidden="true" /></button>
                <button type="button" className={cx(s.btn, s.icon, s.danger)} aria-label={`Remove ${title}`} onClick={() => onChange(rows.filter((_, x) => x !== i))}><Trash2 size={16} aria-hidden="true" /></button>
              </div>
            </div>
            {render(v, (n) => onChange(rows.map((x, k) => (k === i ? n : x))), i)}
          </div>
        );
      })}
      <div className={s.row}>
        <button type="button" className={s.btn} onClick={() => onChange([...rows, blank])}>Add {one}</button>
      </div>
      {help}
    </fieldset>
  );
}

function Photo({ value, onChange, error }: { value?: Obj; onChange: (v: unknown) => void; error?: string }) {
  const id = useId();
  const src = typeof value?.src === "string" ? value.src : "";
  return (
    <div className={cx(src && s.photo)}>
      {src && <img src={src} alt="" />}
      <div className={s.stack}>
        {src && (
          <div className={s.field}>
            <label htmlFor={id}>Describe the photo</label>
            <input id={id} className={s.input} value={String(value?.alt ?? "")} aria-invalid={error ? true : undefined} onChange={(e) => onChange({ ...value, alt: e.target.value })} />
            <small>Read aloud to visitors who cannot see it, and used by Google.</small>
          </div>
        )}
        <div className={s.row}>
          <Upload accept="image/jpeg,image/png,image/webp,image/avif" text={src ? "Replace photo" : "Upload photo"} onDone={(r) => onChange({ ...value, alt: value?.alt ?? "", src: r.src, width: r.width, height: r.height })} />
          <Library onPick={(p) => onChange({ ...value, src: p.src, alt: p.alt || String(value?.alt ?? ""), width: p.width, height: p.height })} />
          {src && <button type="button" className={cx(s.btn, s.danger)} onClick={() => onChange(undefined)}>Remove photo</button>}
        </div>
        {error && <p className={s.bad} data-bad="">{error}</p>}
      </div>
    </div>
  );
}

const LIMIT = 4 * 1024 * 1024;

/** Phone photos are often larger than the server accepts, so they are made smaller first. */
async function shrink(file: File): Promise<File> {
  if (file.size <= LIMIT * 0.9 || !file.type.startsWith("image/")) return file;
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, 2400 / Math.max(bmp.width, bmp.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bmp.width * scale);
  canvas.height = Math.round(bmp.height * scale);
  canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, "image/webp", 0.9));
  return blob ? new File([blob], file.name, { type: blob.type }) : file;
}

function Upload({ accept, text, onDone }: { accept: string; text: string; onDone: (r: { src: string; width?: number; height?: number }) => void }) {
  const [state, setState] = useState<{ busy?: boolean; error?: string }>({});
  // The newest version of the form, so words typed while a file uploads are kept.
  const done = useRef(onDone);
  useEffect(() => { done.current = onDone; });
  const send = async (picked?: File) => {
    if (!picked) return;
    setState({ busy: true });
    try {
      const file = await shrink(picked);
      if (file.size > LIMIT) throw new Error("The file is larger than 4 MB.");
      const body = new FormData();
      body.set("file", file);
      const res = await fetch("/admin/upload/", { method: "POST", body });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.message ?? "The upload did not work. Please try again.");
      setState({});
      done.current(json);
    } catch (e) {
      setState({ error: e instanceof Error ? e.message : "The upload did not work. Please try again." });
    }
  };
  return (
    <div className={s.stack}>
      <label className={s.upload}>
        <input type="file" accept={accept} className={s.fileInput} disabled={state.busy} onChange={(e) => { send(e.target.files?.[0]); e.target.value = ""; }} />
        <span className={s.btn}>{state.busy ? "Uploading" : text}</span>
      </label>
      {state.error && <p className={s.bad} role="alert">{state.error}</p>}
    </div>
  );
}
