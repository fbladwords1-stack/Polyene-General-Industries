"use client";

import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, CornerDownLeft, Search as SearchIcon, X } from "lucide-react";
import styles from "./Search.module.css";

export interface SearchItem {
  label: string;
  href: string;
  type: string;
  /** One line shown under the label. */
  summary?: string;
  /** Extra text that is searched but not shown in full (a snippet appears when it matches). */
  text?: string;
  /** Small line next to the type, e.g. the product line or a date. */
  meta?: string;
  image?: string;
}

const ORDER = ["Product", "Product line", "Company", "Legacy", "Industry", "Resources", "News", "FAQ", "Contact"];
const GROUP_LABEL: Record<string, string> = {
  Product: "Products", "Product line": "Product lines", Company: "Company", Legacy: "Our legacy",
  Industry: "Industries", Resources: "Resources", News: "News and events", FAQ: "FAQs", Contact: "Contact",
};
const SUGGESTIONS = ["20 L jerry can", "Barrel", "Sharps collector", "Polychute", "Founder", "Infrastructure"];

const norm = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Wraps every query term found in the string in <mark>. */
function highlight(s: string, terms: string[]): ReactNode {
  if (!terms.length) return s;
  const re = new RegExp(`((?<![a-z0-9])(?:${terms.map(escape).join("|")}))`, "ig");
  return s.split(re).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : <Fragment key={i}>{part}</Fragment>));
}

/** A short excerpt of `text` around the first matching term. */
function snippet(text: string, terms: string[]): string | null {
  const t = norm(text);
  const hit = terms.map((x) => t.indexOf(x)).filter((i) => i >= 0).sort((a, b) => a - b)[0];
  if (hit === undefined) return null;
  const start = Math.max(0, hit - 50);
  return `${start > 0 ? "…" : ""}${text.slice(start, hit + 110).trim()}…`;
}

/** Search button and dialog over a site-wide index. Ctrl+K or "/" opens it; arrows move, Enter opens. */
export function Search({ items }: { items: SearchItem[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);

  const open = () => {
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

  const terms = useMemo(() => norm(q).split(/\s+/).filter(Boolean), [q]);

  const results = useMemo(() => {
    if (!terms.length) return [];
    const scored = items
      .map((it) => {
        const label = norm(it.label), summary = norm(it.summary ?? ""), rest = norm(`${it.meta ?? ""} ${it.type} ${it.text ?? ""}`);
        let score = 0;
        for (const t of terms) {
          if (label.startsWith(t)) score += 6;
          else if (label.includes(t)) score += 4;
          else if (summary.includes(t)) score += 2;
          else if (rest.includes(t)) score += 1;
          else return null;
        }
        return { it, score };
      })
      .filter((x): x is { it: SearchItem; score: number } => x !== null)
      .sort((a, b) => b.score - a.score || ORDER.indexOf(a.it.type) - ORDER.indexOf(b.it.type));
    const capped: SearchItem[] = [];
    const perType: Record<string, number> = {};
    for (const { it } of scored) {
      perType[it.type] = (perType[it.type] ?? 0) + 1;
      if (perType[it.type] <= (it.type === "Product" ? 6 : 4)) capped.push(it);
    }
    return ORDER.flatMap((type) => capped.filter((i) => i.type === type));
  }, [terms, items]);

  useEffect(() => setSel(0), [q]);
  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-index="${sel}"]`)?.scrollIntoView({ block: "nearest" });
  }, [sel]);

  const onInputKey = (e: React.KeyboardEvent) => {
    if (!results.length) return;
    if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => (s + 1) % results.length); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => (s - 1 + results.length) % results.length); }
    else if (e.key === "Enter") { e.preventDefault(); close(); router.push(results[sel].href); }
  };

  let index = -1;
  return (
    <>
      <button type="button" className={styles.button} onClick={open} aria-label="Search the site">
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
            {!terms.length ? (
              <div className={styles.empty}>
                <p className={styles.groupTitle}>Popular searches</p>
                <div className={styles.chips}>
                  {SUGGESTIONS.map((s) => (
                    <button key={s} type="button" className={styles.chip} onClick={() => { setQ(s); inputRef.current?.focus(); }}>{s}</button>
                  ))}
                </div>
              </div>
            ) : results.length ? (
              ORDER.filter((type) => results.some((r) => r.type === type)).map((type) => (
                <section key={type} className={styles.group} aria-label={GROUP_LABEL[type]}>
                  <p className={styles.groupTitle}>{GROUP_LABEL[type]}</p>
                  <ul role="listbox" className={type === "Product" ? styles.productGrid : styles.list}>
                    {results.filter((r) => r.type === type).map((r) => {
                      index += 1;
                      const i = index;
                      const snip = !norm(`${r.label} ${r.summary ?? ""}`).includes(terms[0]) && r.text ? snippet(r.text, terms) : null;
                      return (
                        <li key={r.href + r.label} role="option" aria-selected={i === sel} id={`sr-${i}`}>
                          <Link
                            href={r.href}
                            data-index={i}
                            className={`${type === "Product" ? styles.product : styles.row} ${i === sel ? styles.on : ""}`}
                            onClick={close}
                            onMouseMove={() => setSel(i)}
                            tabIndex={-1}
                          >
                            {type === "Product" ? (
                              <>
                                <span className={styles.thumb}>
                                  {r.image && <img src={r.image} alt="" loading="lazy" decoding="async" />}
                                </span>
                                <span className={styles.productText}>
                                  {r.meta && <span className={styles.meta}>{r.meta}</span>}
                                  <span className={styles.label}>{highlight(r.label, terms)}</span>
                                  {r.summary && <span className={styles.summary}>{highlight(r.summary, terms)}</span>}
                                </span>
                              </>
                            ) : (
                              <>
                                {r.image ? (
                                  <span className={styles.rowThumb}><img src={r.image} alt="" loading="lazy" decoding="async" /></span>
                                ) : (
                                  <span className={styles.rowIcon} aria-hidden="true"><ArrowRight size={16} /></span>
                                )}
                                <span className={styles.rowText}>
                                  <span className={styles.label}>{highlight(r.label, terms)}{r.meta && <span className={styles.inlineMeta}> · {r.meta}</span>}</span>
                                  {(snip || r.summary) && <span className={styles.summary}>{highlight(snip ?? r.summary ?? "", terms)}</span>}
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
              ))
            ) : (
              <div className={styles.empty} role="status">
                <p className={styles.noTitle}>No results for “{q}”</p>
                <p className={styles.hint}>Try a size like “20 L”, a product name, or <Link href="/contact/" onClick={close}>ask our team</Link>.</p>
              </div>
            )}
          </div>

          <div className={styles.foot} aria-hidden="true">
            <span><kbd>↑</kbd><kbd>↓</kbd> to move</span>
            <span><kbd>Enter</kbd> to open</span>
            <span><kbd>Esc</kbd> to close</span>
            {terms.length > 0 && <span className={styles.count}>{results.length} results</span>}
          </div>
        </div>
      </dialog>
    </>
  );
}
