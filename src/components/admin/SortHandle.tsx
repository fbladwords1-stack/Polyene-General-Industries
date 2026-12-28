"use client";

import { useEffect, useLayoutEffect, useRef, useState, useTransition } from "react";
import { GripVertical } from "lucide-react";
import { moveItem } from "@/app/admin/actions";
import { cx } from "@/lib/utils";
import s from "./admin.module.css";

interface Props { at: { key: string; index: number; print: string; title: string } }
type Spot = { x: number; y: number; w: number; h: number };

/** Row or card around the handle, and everything it can change places with. */
const listOf = (handle: HTMLElement) => {
  const me = handle.closest<HTMLElement>("[data-sort]")!;
  return { me, all: [...me.parentElement!.children].filter((el): el is HTMLElement => el instanceof HTMLElement && el.dataset.sort === me.dataset.sort) };
};
const shift = (el: HTMLElement, x: number, y: number) => { el.style.setProperty("--dx", `${x}px`); el.style.setProperty("--dy", `${y}px`); };
const clear = (all: HTMLElement[]) => all.forEach((el) => { delete el.dataset.drag; el.style.removeProperty("--dx"); el.style.removeProperty("--dy"); });
/** Item to focus again after a move with the keyboard, as its row is drawn anew in the new place. */
let focusNext: string | null = null;

/** Handle to drag a row or card to its new place. The arrow keys move it one place. */
export function SortHandle({ at }: Props) {
  const button = useRef<HTMLButtonElement>(null);
  const moved = useRef<HTMLElement[]>([]);
  const stop = useRef<() => void>(undefined);
  const [error, setError] = useState("");
  const [said, setSaid] = useState("");
  const [waiting, start] = useTransition();

  // The list is back in its new order, so the shifted rows can let go.
  useLayoutEffect(() => {
    clear(moved.current);
    moved.current = [];
    if (focusNext === at.print) { focusNext = null; button.current?.focus(); }
  }, [at.print]);
  useEffect(() => () => stop.current?.(), []);

  const save = (all: HTMLElement[], place: number) => {
    const target = all[place];
    setError("");
    start(async () => {
      const data = new FormData();
      for (const [k, v] of Object.entries({ ...at, to: target.dataset.index, toPrint: target.dataset.print })) data.set(k, String(v));
      const r = await moveItem({}, data).catch(() => ({ error: "This did not save. Please try again." }));
      if (r.error) { focusNext = null; clear(all); setError(r.error); }
      else setSaid(`${at.title} is now ${place + 1} of ${all.length}.`);
    });
  };

  const drag = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 || waiting) return;
    const handle = e.currentTarget, { me, all } = listOf(handle), from = all.indexOf(me), id = e.pointerId;
    const spots: Spot[] = all.map((el) => { const r = el.getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height }; });
    const x0 = e.pageX, y0 = e.pageY;
    let cx0 = e.clientX, cy0 = e.clientY, place = from, active = false, frame = 0;
    handle.setPointerCapture(id);

    const draw = () => {
      const dx = cx0 + scrollX - x0, dy = cy0 + scrollY - y0, mine = spots[from];
      const far = (p: Spot) => Math.hypot(p.x + p.w / 2 - (mine.x + mine.w / 2 + dx), p.y + p.h / 2 - (mine.y + mine.h / 2 + dy));
      place = spots.reduce((best, p, i) => (far(p) < far(spots[best]) ? i : best), 0);
      const order = all.filter((el) => el !== me);
      order.splice(place, 0, me);
      order.forEach((el, i) => { if (el !== me) { const own = spots[all.indexOf(el)]; shift(el, spots[i].x - own.x, spots[i].y - own.y); } });
      // A list moves up and down only. Cards move freely.
      shift(me, me.tagName === "TR" ? 0 : dx, dy);
    };
    // Scrolls the page while the pointer rests near the top or the foot of the screen.
    const loop = () => {
      const by = cy0 < 110 ? -10 : cy0 > innerHeight - 70 ? 10 : 0;
      if (by) { scrollBy({ top: by, behavior: "instant" }); draw(); }
      frame = requestAnimationFrame(loop);
    };
    const off = new AbortController(), on = { signal: off.signal };
    const end = (keep: boolean) => {
      off.abort();
      cancelAnimationFrame(frame);
      stop.current = undefined;
      delete document.documentElement.dataset.sorting;
      if (!active) return;
      if (!keep || place === from) { clear(all); return; }
      me.dataset.drag = "drop";
      shift(me, spots[place].x - spots[from].x, spots[place].y - spots[from].y);
      moved.current = all;
      save(all, place);
    };
    stop.current = () => { active = false; end(false); };
    handle.addEventListener("pointermove", (m: PointerEvent) => {
      cx0 = m.clientX; cy0 = m.clientY;
      if (!active) {
        if (Math.hypot(m.pageX - x0, m.pageY - y0) < 4) return;
        active = true;
        document.documentElement.dataset.sorting = "";
        all.forEach((el) => { el.dataset.drag = el === me ? "on" : "near"; });
        frame = requestAnimationFrame(loop);
      }
      draw();
    }, on);
    handle.addEventListener("pointerup", () => end(true), on);
    handle.addEventListener("pointercancel", () => end(false), on);
    document.addEventListener("keydown", (k) => { if (k.key === "Escape") end(false); }, on);
  };

  const keys = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const by = e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : 0;
    if (!by) return;
    e.preventDefault();
    const { me, all } = listOf(e.currentTarget), place = all.indexOf(me) + by;
    if (waiting || !all[place]) return;
    focusNext = at.print;
    save(all, place);
  };

  return (
    <>
      <button ref={button} type="button" className={s.grip} aria-label={`Move ${at.title}. Drag it, or use the arrow keys.`} data-tip="Drag to move" onPointerDown={drag} onKeyDown={keys}><GripVertical size={16} aria-hidden="true" /></button>
      <span className="visually-hidden" role="status">{said}</span>
      {error && <p className={cx(s.note, s.wrong, s.toast)} role="alert">{error}</p>}
    </>
  );
}
