"use client";

import { useEffect, useRef } from "react";
import s from "./admin.module.css";

/** One tooltip for the whole admin. Any element with data-tip shows it on hover and keyboard focus. */
export function Tips() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const tip = box.current!;
    let now: Element | null = null;
    const hide = () => { now = null; tip.hidden = true; };
    const show = (el: Element) => {
      now = el;
      tip.textContent = el.getAttribute("data-tip");
      tip.hidden = false;
      // Measured from the left edge, or a box that last sat near the right edge would wrap and miss its icon.
      tip.style.setProperty("--x", "0px");
      const at = el.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight, gap = 6;
      const side = el.getAttribute("data-side") === "right" ? "right" : at.top - h - gap < 4 ? "bottom" : "top";
      const middle = at.left + at.width / 2;
      const x = Math.max(4, Math.min(side === "right" ? at.right + gap : middle - w / 2, document.documentElement.clientWidth - w - 4));
      const y = side === "right" ? at.top + at.height / 2 - h / 2 : side === "top" ? at.top - h - gap : at.bottom + gap;
      const set = (name: string, n: number) => tip.style.setProperty(name, `${n}px`);
      set("--x", x);
      set("--y", y);
      // The arrow keeps pointing at the icon when the box is pushed in from the edge of the screen.
      set("--arrow", Math.max(8, Math.min(middle - x, w - 8)));
      tip.dataset.place = side;
      // Starts the soft entrance again for each icon.
      tip.getAnimations().forEach((a) => { a.cancel(); a.play(); });
    };
    const find = (e: Event) => (e.target instanceof Element ? e.target.closest("[data-tip]") : null);
    const over = (e: PointerEvent) => {
      if (e.pointerType === "touch" || "sorting" in document.documentElement.dataset) return;
      const el = find(e);
      if (el !== now) (el ? show : hide)(el!);
    };
    const focus = (e: FocusEvent) => { const el = find(e); if (el?.matches(":focus-visible")) show(el); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") hide(); };
    const stop = new AbortController(), on = { signal: stop.signal };
    document.addEventListener("pointerover", over, on);
    document.documentElement.addEventListener("pointerleave", hide, on);
    document.addEventListener("focusin", focus, on);
    document.addEventListener("focusout", hide, on);
    document.addEventListener("click", hide, on);
    document.addEventListener("pointerdown", hide, on);
    document.addEventListener("keydown", key, on);
    window.addEventListener("scroll", hide, { ...on, capture: true, passive: true });
    return () => stop.abort();
  }, []);
  // The buttons already carry their name for screen readers.
  return <div ref={box} className={s.tooltip} aria-hidden="true" hidden />;
}
