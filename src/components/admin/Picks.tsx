"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { bulkChange, type Bulk, type Result } from "@/app/admin/actions";
import { cx } from "@/lib/utils";
import s from "./admin.module.css";

/** A tick box on a row or card. Picks (around the list) reads what is ticked. */
export const Pick = ({ index, print, title }: { index: number; print: string; title: string }) => (
  <label className={s.pickBox}><input type="checkbox" data-pick={index} data-print={print} aria-label={`Select ${title}`} /></label>
);

interface Props { list: string; one: string; many: string; children: React.ReactNode }

/** A list whose items can be ticked, with one bar to publish, hide or delete them together. */
export function Picks({ list, one, many, children }: Props) {
  const area = useRef<HTMLDivElement>(null), all = useRef<HTMLInputElement>(null), ask = useRef<HTMLDialogElement>(null);
  const [n, setN] = useState(0);
  const [result, setResult] = useState<Result>({});
  const [waiting, start] = useTransition();

  const boxes = () => [...(area.current?.querySelectorAll<HTMLInputElement>("[data-pick]") ?? [])];
  const count = () => {
    const every = boxes(), on = every.filter((b) => b.checked).length;
    setN(on);
    if (all.current) { all.current.checked = on > 0 && on === every.length; all.current.indeterminate = on > 0 && on < every.length; }
  };
  const tick = (on: boolean) => { boxes().forEach((b) => { b.checked = on; }); count(); };
  // The rows change after a search, another tab or a save.
  useEffect(count);

  const run = (what: Bulk) => start(async () => {
    const picks = boxes().filter((b) => b.checked).map((b) => ({ index: Number(b.dataset.pick), print: b.dataset.print! }));
    const r = await bulkChange(list, picks, what).catch(() => ({ error: "This did not work. Please try again." }));
    ask.current?.close();
    setResult(r);
    if (!("error" in r)) tick(false);
  });
  const words = `${n} ${n === 1 ? one : many}`;

  return (
    <div ref={area} onChange={(e) => { if ((e.target as HTMLElement).dataset.pick) { setResult({}); count(); } }}>
      <div className={s.picks} data-on={n > 0}>
        <label className={s.check}><input ref={all} type="checkbox" onChange={(e) => { setResult({}); tick(e.target.checked); }} />{n ? `${n} selected` : "Select all"}</label>
        {n > 0 && (
          <div className={s.row}>
            <button type="button" className={s.btn} disabled={waiting} onClick={() => run("publish")}>Publish</button>
            <button type="button" className={s.btn} disabled={waiting} onClick={() => run("draft")}>Move to draft</button>
            <button type="button" className={cx(s.btn, s.danger)} disabled={waiting} onClick={() => ask.current?.showModal()}>Delete</button>
          </div>
        )}
        <p role="status" className={result.error ? s.bad : s.muted}>{waiting ? "Please wait" : result.error ?? result.ok}</p>
      </div>
      {children}
      <dialog ref={ask} className={s.dialog} aria-label={`Delete ${words}`}>
        <div className={s.stack}>
          <p><strong>{`Delete ${words}?`}</strong></p>
          <p className={s.muted}>They disappear from the website. You can bring them back from History.</p>
          <div className={s.row}>
            <button type="button" className={cx(s.btn, s.danger)} disabled={waiting} onClick={() => run("delete")}>{waiting ? "Please wait" : "Yes, delete"}</button>
            <button type="button" className={s.btn} onClick={() => ask.current?.close()}>Cancel</button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
