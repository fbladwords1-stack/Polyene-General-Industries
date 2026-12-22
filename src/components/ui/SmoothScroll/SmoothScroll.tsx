"use client";

import { useEffect } from "react";

/**
 * Smooth mouse-wheel scrolling, tuned to the Pactum template: a wheel step glides
 * to its target (about half the distance in the first 50ms, settled by ~400ms)
 * instead of jumping. Touch, keyboard, scrollbar and anchor jumps stay native.
 * Off for coarse pointers, reduced motion, inner scroll areas and locked pages.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const LERP = 0.18; // share of the remaining distance covered per 60 fps frame
    let target = window.scrollY;
    let current = window.scrollY;
    let raf = 0;
    let last = 0;

    const max = () => document.documentElement.scrollHeight - window.innerHeight;
    const locked = () => document.body.style.overflow === "hidden" || document.documentElement.style.overflow === "hidden";

    /** True when the wheel should scroll an inner element (menus, tables, sliders) instead of the page. */
    const innerScroller = (el: Element | null, dy: number) => {
      while (el && el !== document.body && el !== document.documentElement) {
        if (el instanceof HTMLElement) {
          if (el.dataset.nativeScroll !== undefined) return true;
          const oy = getComputedStyle(el).overflowY;
          if ((oy === "auto" || oy === "scroll") && el.scrollHeight > el.clientHeight) {
            if ((dy > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1) || (dy < 0 && el.scrollTop > 0)) return true;
          }
        }
        el = el.parentElement;
      }
      return false;
    };

    const step = (now: number) => {
      const dt = last ? Math.min(now - last, 64) : 16.67;
      last = now;
      const k = 1 - Math.pow(1 - LERP, dt / 16.67);
      current += (target - current) * k;
      if (Math.abs(target - current) < 0.5) {
        current = target;
        window.scrollTo({ top: current, behavior: "instant" });
        raf = 0;
        last = 0;
        return;
      }
      window.scrollTo({ top: current, behavior: "instant" });
      raf = requestAnimationFrame(step);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.defaultPrevented || e.ctrlKey || locked()) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (innerScroller(e.target as Element, e.deltaY)) return;
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;
      e.preventDefault();
      if (!raf) { current = window.scrollY; target = current; }
      target = Math.max(0, Math.min(max(), target + e.deltaY * unit));
      if (!raf) raf = requestAnimationFrame(step);
    };

    // Keyboard, scrollbar or anchor scrolling: stop gliding and follow the page.
    const onScroll = () => {
      if (!raf) { current = target = window.scrollY; return; }
      if (Math.abs(window.scrollY - current) > 2) {
        cancelAnimationFrame(raf);
        raf = 0;
        last = 0;
        current = target = window.scrollY;
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
