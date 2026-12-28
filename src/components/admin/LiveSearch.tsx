"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { Search, X } from "lucide-react";
import { quickSearch } from "@/app/admin/actions";
import type { Hit } from "@/lib/admin/search";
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

/** Search in the top bar. It shows results below the field, so an open form is never left by accident. */
export function TopSearch() {
  const router = useRouter();
  const box = useRef<HTMLFormElement>(null), timer = useRef<ReturnType<typeof setTimeout>>(undefined), turn = useRef(0);
  const [value, setValue] = useState("");
  const [hits, setHits] = useState<Hit[] | null>(null);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => () => clearTimeout(timer.current), []);

  const type = (v: string) => {
    setValue(v);
    clearTimeout(timer.current);
    const mine = ++turn.current, q = v.trim();
    if (!q) { setHits(null); setOpen(false); setBusy(false); return; }
    timer.current = setTimeout(async () => {
      setBusy(true);
      const found = await quickSearch(q).catch(() => []);
      // A slower, older answer must not replace a newer one.
      if (mine !== turn.current) return;
      setHits(found); setOpen(true); setBusy(false);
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
  const all = `/admin/search/?${new URLSearchParams({ q: value.trim() })}`;
  return (
    <form ref={box} role="search" className={cx(s.findForm, s.topFind)} onKeyDown={move}
      onSubmit={(e) => { e.preventDefault(); if (value.trim()) { close(); router.push(all); } }}
      onFocus={() => { if (hits && value.trim()) setOpen(true); }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) close(); }}>
      <Field value={value} onValue={type} label="Search the admin" placeholder="Search products, pages, news" busy={busy} />
      {open && hits && (
        <div className={s.hits}>
          {hits.length ? (
            <ul role="list">{hits.map((h) => <li key={h.href}><Link href={h.href} data-hit="" onClick={close}><span>{h.title}</span><small>{h.note}</small></Link></li>)}</ul>
          ) : <p>Nothing matches this search.</p>}
          {hits.length > 0 && <Link href={all} data-hit="" className={s.allHits} onClick={close}>See all results</Link>}
        </div>
      )}
      <span className="visually-hidden" role="status">{open && hits ? `${hits.length} ${hits.length === 1 ? "result" : "results"}` : ""}</span>
    </form>
  );
}
