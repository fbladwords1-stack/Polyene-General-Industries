"use client";

import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CornerDownLeft, Search as SearchIcon, X } from "lucide-react";
import { createSearch, type Found, type OtherName } from "@/lib/search";
import type { SearchItem } from "@/lib/searchIndex";
import { cx } from "@/lib/utils";
import styles from "./Search.module.css";

const ORDER = ["Product", "Product line", "Company", "Legacy", "Industry", "Resources", "News", "FAQ", "Contact"];
const GROUP_LABEL: Record<string, string> = {
  Product: "Products", "Product line": "Product lines", Company: "Company", Legacy: "Our legacy",
  Industry: "Industries", Resources: "Resources", News: "News and events", FAQ: "FAQs", Contact: "Contact",
};
const SUGGESTIONS = ["20 L jerry can", "Barrel", "Sharps collector", "Polychute", "Founder", "Infrastructure"];

/** The search data is fetched once, when someone is about to search, so pages stay light. */
type Finder = (q: string) => Found<SearchItem>;
let loading: Promise<Finder> | undefined;
const load = () => (loading ??= fetch("/search-index.json")
  .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json() as Promise<{ items: SearchItem[]; names: OtherName[] }>; })
  .then((d) => createSearch(d.items, d.names))
  .catch((e) => { loading = undefined; throw e; }));

const NOTHING: Found<SearchItem> = { hits: [], near: [], mark: null };
const isProduct = (i: SearchItem) => i.type === "Product" || i.type === "Product line";

/** Puts the found words in <mark>. */
const highlight = (s: string, mark: RegExp | null): ReactNode =>
  (mark ? s.split(mark).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : <Fragment key={i}>{part}</Fragment>)) : s);

/** A short excerpt of a long text around the first match. */
function snippet(text: string, mark: RegExp): string | null {
  const hit = text.search(mark);
  if (hit < 0) return null;
  const start = Math.max(0, hit - 50);
  return `${start > 0 ? "…" : ""}${text.slice(start, hit + 110).trim()}…`;
}

interface Group { title: string; type: string; items: SearchItem[] }

/** Search button and dialog for the whole site. Ctrl+K or "/" opens it; arrows move, Enter opens. */
export function Search() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const [find, setFind] = useState<Finder>();
  const [failed, setFailed] = useState(false);

  const prepare = () => { load().then((f) => { setFind(() => f); setFailed(false); }, () => setFailed(true)); };
  const open = () => {
    if (dialogRef.current?.open) return;
    prepare();
    dialogRef.current?.showModal();
    requestAnimationFrame(() => inputRef.current?.focus());
  };
  const close = () => dialogRef.current?.close();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.closest("input, textarea, select, [contenteditable]");
      if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        open();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const asked = q.trim();
  const found = useMemo(() => (find && asked ? find(asked) : NOTHING), [find, asked]);
  const { mark, fixed } = found;

  // The kind of result with the best match comes first.
  const groups = useMemo((): Group[] => {
    const best = new Map<string, { score: number; items: SearchItem[] }>();
    for (const { item, score } of found.hits) {
      const g = best.get(item.type) ?? { score, items: [] };
      if (g.items.length < (item.type === "Product" ? 6 : 4)) g.items.push(item);
      best.set(item.type, g);
    }
    const all = [...best].sort(([a, x], [b, y]) => y.score - x.score || ORDER.indexOf(a) - ORDER.indexOf(b)).map(([type, g]) => ({ title: GROUP_LABEL[type] ?? type, type, items: g.items }));
    const near = found.near.filter(isProduct).slice(0, 6);
    return near.length ? [{ title: "Closest products", type: "Product", items: near }, ...all.map((g) => ({ ...g, items: g.items.filter((i) => !near.includes(i)) })).filter((g) => g.items.length)] : all;
  }, [found]);
  const results = groups.flatMap((g) => g.items);

  useEffect(() => setSel(0), [q]);
  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-index="${sel}"]`)?.scrollIntoView({ block: "nearest" });
  }, [sel]);

  const onInputKey = (e: React.KeyboardEvent) => {
    if (!results.length) return;
    if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => (s + 1) % results.length); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => (s - 1 + results.length) % results.length); }
    else if (e.key === "Enter") { e.preventDefault(); listRef.current?.querySelector<HTMLElement>(`[data-index="${sel}"]`)?.click(); }
  };

  // The words that were typed go into the Product field of the form.
  const quote = <Link href={`/request-a-quote/?product=${encodeURIComponent(asked)}`} className={styles.quote} onClick={close}>Ask for a quote<ArrowRight size={16} aria-hidden="true" /></Link>;
  let index = -1;
  return (
    <>
      <button type="button" className={styles.button} onClick={open} onPointerEnter={prepare} onFocus={prepare} aria-label="Search the site">
        <SearchIcon size={18} aria-hidden="true" />
      </button>
      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-label="Search"
        onClick={(e) => { if (e.target === dialogRef.current) close(); }}
        onClose={() => setQ("")}
      >
        <div className={styles.panel}>
          <div className={styles.field}>
            <SearchIcon size={22} aria-hidden="true" className={styles.fieldIcon} />
            <input
              ref={inputRef}
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={onInputKey}
              placeholder="Search products, sizes, people, pages…"
              aria-label="Search the site"
              aria-controls="search-results"
              aria-activedescendant={results.length ? `sr-${sel}` : undefined}
              className={styles.input}
              autoComplete="off"
            />
            <button type="button" className={styles.close} onClick={close} aria-label="Close search"><X size={18} /></button>
          </div>

          <div className={styles.body} ref={listRef} id="search-results">
            {!asked ? (
              <div className={styles.empty}>
                <p className={styles.groupTitle}>Popular searches</p>
                <div className={styles.chips}>
                  {SUGGESTIONS.map((s) => (
                    <button key={s} type="button" className={styles.chip} onClick={() => { setQ(s); inputRef.current?.focus(); }}>{s}</button>
                  ))}
                </div>
              </div>
            ) : !find ? (
              <div className={styles.empty} role="status">
                {failed ? <p className={styles.hint}>The search could not load. Check your connection and <button type="button" className={styles.again} onClick={prepare}>try again</button>.</p> : <p className={styles.hint}>Loading the search</p>}
              </div>
            ) : results.length ? (<>
              {fixed && !found.near.length && <p className={styles.fixed} role="status">Showing results for <strong>{fixed}</strong></p>}
              {found.near.length > 0 && groups[0].title === "Closest products" && (
                <div className={styles.ask}><p>No exact match for “{asked}”. These come closest.</p>{quote}</div>
              )}
              {groups.map(({ title, type, items }) => (
                <section key={title} className={styles.group} aria-label={title}>
                  <p className={styles.groupTitle}>{title}</p>
                  <ul role="listbox" className={type === "Product" ? styles.productGrid : styles.list}>
                    {items.map((r) => {
                      index += 1;
                      const i = index;
                      const snip = mark && r.text && `${r.label} ${r.summary ?? ""}`.search(mark) < 0 ? snippet(r.text, mark) : null;
                      return (
                        <li key={r.href + r.label} role="option" aria-selected={i === sel} id={`sr-${i}`}>
                          <Link
                            href={r.href}
                            data-index={i}
                            className={cx(type === "Product" ? styles.product : styles.row, i === sel && styles.on)}
                            onClick={close}
                            onMouseMove={() => setSel(i)}
                            tabIndex={-1}
                          >
                            {type === "Product" ? (
                              <>
                                <span className={styles.thumb}>
                                  {r.image && <Image src={r.image} alt="" width={96} height={72} />}
                                </span>
                                <span className={styles.productText}>
                                  {r.meta && <span className={styles.meta}>{r.meta}</span>}
                                  <span className={styles.label}>{highlight(r.label, mark)}</span>
                                  {r.summary && <span className={styles.summary}>{highlight(r.summary, mark)}</span>}
                                </span>
                              </>
                            ) : (
                              <>
                                {r.image ? (
                                  <span className={styles.rowThumb}><Image src={r.image} alt="" width={64} height={48} /></span>
                                ) : (
                                  <span className={styles.rowIcon} aria-hidden="true"><ArrowRight size={16} /></span>
                                )}
                                <span className={styles.rowText}>
                                  <span className={styles.label}>{highlight(r.label, mark)}{r.meta && <span className={styles.inlineMeta}> · {r.meta}</span>}</span>
                                  {(snip || r.summary) && <span className={styles.summary}>{highlight(snip ?? r.summary ?? "", mark)}</span>}
                                </span>
                                <CornerDownLeft size={15} aria-hidden="true" className={styles.enter} />
                              </>
                            )}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ))}
            </>) : (
              <div className={styles.empty} role="status">
                <p className={styles.noTitle}>No results for “{asked}”</p>
                <p className={styles.hint}>Try a size such as “20 L” or a product name. You can also send us what you need, and our team will help.</p>
                {quote}
              </div>
            )}
          </div>

          <div className={styles.foot} aria-hidden="true">
            <span><kbd>↑</kbd><kbd>↓</kbd> to move</span>
            <span><kbd>Enter</kbd> to open</span>
            <span><kbd>Esc</kbd> to close</span>
            {asked && find && <span className={styles.count}>{results.length} {results.length === 1 ? "result" : "results"}</span>}
          </div>
        </div>
      </dialog>
    </>
  );
}
