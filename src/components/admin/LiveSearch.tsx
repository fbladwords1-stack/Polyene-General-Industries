"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import { Search, X } from "lucide-react";
import { findPeople } from "@/app/admin/actions";
import type { AdminDoc, Hit } from "@/lib/admin/search";
import { createSearch, type Found, type OtherName } from "@/lib/search";
import { cx } from "@/lib/utils";
import s from "./admin.module.css";

const WAIT = 200;

interface FieldProps { value: string; onValue: (v: string) => void; label: string; placeholder: string; busy?: boolean; children?: React.ReactNode }
function Field({ value, onValue, label, placeholder, busy, children }: FieldProps) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <div className={s.find} data-busy={busy || undefined}>
      <Search size={17} aria-hidden="true" />
      <input ref={input} name="q" type="search" autoComplete="off" maxLength={100} value={value} onChange={(e) => onValue(e.target.value)} placeholder={placeholder} aria-label={label} />
      {value && <button type="button" className={s.clear} aria-label="Clear search" onClick={() => { onValue(""); input.current?.focus(); }}><X size={15} aria-hidden="true" /></button>}
      {children}
    </div>
  );
}

/** Search field of a list. The list follows while typing, and any other field in the form counts too. */
export function LiveSearch({ path, q, keep = {}, label, placeholder, className, children }: { path: string; q: string; keep?: Record<string, string>; label: string; placeholder: string; className?: string; children?: React.ReactNode }) {
  const router = useRouter();
  const form = useRef<HTMLFormElement>(null), timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [value, setValue] = useState(q);
  const [busy, start] = useTransition();
  useEffect(() => () => clearTimeout(timer.current), []);
  const go = (wait: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      if (!form.current) return;
      const all = [...new FormData(form.current)].map(([k, v]) => [k, String(v).trim()]).filter(([, v]) => v);
      start(() => router.replace(all.length ? `${path}?${new URLSearchParams(all)}` : path, { scroll: false }));
    }, wait);
  };
  return (
    <form ref={form} role="search" className={className ?? s.findForm} onSubmit={(e) => { e.preventDefault(); go(0); }} onChange={(e) => { if (e.target instanceof HTMLSelectElement) go(0); }}>
      {Object.entries(keep).map(([k, v]) => v && <input key={k} type="hidden" name={k} value={v} />)}
      <Field value={value} onValue={(v) => { setValue(v); go(WAIT); }} label={label} placeholder={placeholder} busy={busy} />
      {children}
    </form>
  );
}

type Finder = (q: string) => Found<AdminDoc>;
interface Shown { list: AdminDoc[]; total: number; near: boolean; fixed?: string }

/** Search in the top bar. It shows results below the field, so an open form is never left by accident. */
export function TopSearch() {
  const router = useRouter();
  const box = useRef<HTMLFormElement>(null), timer = useRef<ReturnType<typeof setTimeout>>(undefined), turn = useRef(0), loaded = useRef(0);
  const [value, setValue] = useState("");
  const [find, setFind] = useState<Finder>();
  const [failed, setFailed] = useState(false);
  const [people, setPeople] = useState<Hit[]>([]);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => () => clearTimeout(timer.current), []);

  // Content comes once and is searched right here, so results follow every letter. After a while it is loaded again.
  const prepare = () => {
    if (Date.now() - loaded.current < 60_000) return;
    loaded.current = Date.now();
    fetch("/admin/find/", { cache: "no-store" })
      .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json() as Promise<{ items: AdminDoc[]; names: OtherName[] }>; })
      .then((d) => { const search = createSearch(d.items, d.names); setFind(() => search); setFailed(false); })
      .catch(() => { loaded.current = 0; setFailed(true); });
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.closest?.("input, textarea, select, [contenteditable]");
      if (!((e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !typing)) || document.querySelector("dialog[open]")) return;
      e.preventDefault();
      box.current?.querySelector("input")?.select();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const q = value.trim();
  const shown = useMemo((): Shown | null => {
    if (!find || !q) return null;
    const { hits, near, fixed } = find(q), exact = !near.length;
    return { list: exact ? hits.slice(0, 6).map((h) => h.item) : [...new Set([...near.slice(0, 4), ...hits.map((h) => h.item)])].slice(0, 6), total: hits.length + near.length, near: !exact, fixed: exact ? fixed : undefined };
  }, [find, q]);

  const type = (v: string) => {
    setValue(v);
    clearTimeout(timer.current);
    const mine = ++turn.current, words = v.trim();
    setOpen(Boolean(words));
    if (words.length < 2) { setPeople([]); setBusy(false); return; }
    // Customers stay on the server, so only their search waits for a pause in the typing.
    timer.current = setTimeout(async () => {
      setBusy(true);
      const list = await findPeople(words).catch(() => []);
      // A slower, older answer must not replace a newer one.
      if (mine !== turn.current) return;
      setPeople(list); setBusy(false);
    }, WAIT);
  };
  const close = () => setOpen(false);
  const move = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") { close(); box.current?.querySelector("input")?.focus(); return; }
    if (!open || (e.key !== "ArrowDown" && e.key !== "ArrowUp")) return;
    const stops = [...box.current!.querySelectorAll<HTMLElement>("input, [data-hit]")];
    const next = stops[stops.indexOf(document.activeElement as HTMLElement) + (e.key === "ArrowDown" ? 1 : -1)];
    if (next) { e.preventDefault(); next.focus(); }
  };
  const all = `/admin/search/?${new URLSearchParams({ q })}`;
  const row = (h: { href: string; photo?: string }, title: string, note: string) => (
    <li key={h.href}><Link href={h.href} data-hit="" prefetch={false} onClick={close}>{h.photo ? <img src={h.photo.replace(/([?&])w=\d+&h=\d+/, "$1w=96&h=96")} alt="" /> : <i aria-hidden="true">{title.slice(0, 1)}</i>}<span>{title}<small>{note}</small></span></Link></li>
  );
  const n = (shown?.total ?? 0) + people.length;
  return (
    <form ref={box} role="search" className={cx(s.findForm, s.topFind)} onKeyDown={move} onPointerEnter={prepare}
      onSubmit={(e) => { e.preventDefault(); if (q) { close(); router.push(all); } }}
      onFocus={() => { prepare(); if (q) setOpen(true); }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) close(); }}>
      <Field value={value} onValue={type} label="Search the admin" placeholder="Search products, pages, news" busy={busy || (open && !find && !failed)} />
      {open && q && (shown || failed || people.length > 0) && (
        <div className={s.hits}>
          {failed && !shown && <p>The search could not load. Press Enter to search anyway.</p>}
          {shown?.fixed && <p>Showing results for <strong>{shown.fixed}</strong></p>}
          {shown?.near && <p>No exact match. These come closest.</p>}
          {shown && shown.list.length > 0 && <ul role="list">{shown.list.map((h) => row(h, h.label, h.meta))}</ul>}
          {people.length > 0 && <><h3>Enquiries</h3><ul role="list">{people.map((h) => row(h, h.title, h.note))}</ul></>}
          {shown && !shown.list.length && !people.length && !busy && <p>Nothing matches this search.</p>}
          {n > 0 && <Link href={all} data-hit="" className={s.allHits} onClick={close}>See all results</Link>}
        </div>
      )}
      <span className="visually-hidden" role="status">{open && shown ? `${n} ${n === 1 ? "result" : "results"}` : ""}</span>
    </form>
  );
}
