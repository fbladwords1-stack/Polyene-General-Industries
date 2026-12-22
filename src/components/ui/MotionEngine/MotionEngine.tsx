"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { animate, stagger, utils } from "animejs";

/*
 * One motion engine for the whole site, on anime.js.
 *
 * Macro (as things scroll into view, once):
 *   - main h2 headings: letters rise and fill in reading order
 *   - [data-fx] blocks: rise 28px and fade in (data-fx="1".."4" adds a small stagger); [data-zoom] photos settle via CSS
 *   - [data-stagger] lists: children rise one after another ("rise": letters climb out of a clipped line)
 * Micro:
 *   - buttons and arrow chips press in on pointer down and spring back
 *
 * Why this cannot get stuck (the old per-page observers could):
 *   - it watches the DOM, so content added later (tab switches, client lists) is picked up
 *   - anything already on screen or above it when found is shown at once, never hidden
 *   - once scrolling stops, anything still waiting that is on screen or scrolled past is finished
 *   - every animation is a one-shot to its final state, not tied to scroll position
 * Reduced motion: everything is shown in its final state and nothing moves.
 */

const HEADINGS = "main h2";
const BLOCKS = "[data-fx], [data-zoom]";
const LISTS = "[data-stagger]";
const PRESS = "[data-press]";
const EASE = "outQuart";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Split a heading's text into word and letter spans; inner spans (accent words) keep their colour. */
function splitHeading(h: HTMLElement): HTMLElement[] {
  const already = h.querySelectorAll<HTMLElement>(".hf-ch");
  if (already.length) return Array.from(already);
  if (!h.hasAttribute("aria-label")) h.setAttribute("aria-label", (h.textContent ?? "").replace(/\s+/g, " ").trim());
  const walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT);
  const texts: Text[] = [];
  while (walker.nextNode()) texts.push(walker.currentNode as Text);
  for (const node of texts) {
    const frag = document.createDocumentFragment();
    for (const part of (node.textContent ?? "").split(/(\s+)/)) {
      if (!part) continue;
      if (/^\s+$/.test(part)) { frag.append(document.createTextNode(" ")); continue; }
      const word = document.createElement("span");
      word.className = "hf-word";
      word.setAttribute("aria-hidden", "true");
      for (const ch of Array.from(part)) {
        const l = document.createElement("span");
        l.className = "hf-ch";
        l.textContent = ch;
        word.append(l);
      }
      frag.append(word);
    }
    node.replaceWith(frag);
  }
  return Array.from(h.querySelectorAll<HTMLElement>(".hf-ch"));
}

type Item = { el: HTMLElement; kind: "heading" | "block" | "list"; parts?: HTMLElement[]; done?: boolean };

export function MotionEngine() {
  const path = usePathname();

  useEffect(() => {
    const items = new Map<Element, Item>();
    const still = reduced();

    const isBelow = (el: Element) => el.getBoundingClientRect().top > window.innerHeight * 0.92;

    const play = (it: Item, instant = false) => {
      if (it.done) return;
      it.done = true;
      io?.unobserve(it.el);
      if (it.kind === "block") {
        it.el.setAttribute("data-in", ""); // photos inside [data-zoom] settle from 1.2x via CSS
        if (!it.el.hasAttribute("data-fx")) return;
        if (instant || still) { utils.set(it.el, { opacity: 1, y: 0 }); return; }
        // Same rise as card grids; data-fx="1".."4" staggers blocks that sit side by side.
        const order = Math.min(4, Number(it.el.dataset.fx) || 0);
        animate(it.el, { opacity: [0, 1], y: [28, 0], duration: 800, delay: order * 90, ease: EASE });
        return;
      }
      const targets = it.kind === "heading" ? it.parts! : (Array.from(it.el.children) as HTMLElement[]);
      if (instant || still) { utils.set(targets, { opacity: 1, y: 0 }); return; }
      if (it.kind === "heading") {
        animate(targets, {
          opacity: [0.15, 1],
          y: ["0.35em", "0em"],
          duration: 650,
          delay: stagger(Math.max(8, Math.min(22, 700 / targets.length))),
          ease: EASE,
        });
      } else if (it.el.dataset.stagger === "rise") {
        // Big display word (footer wordmark): each letter climbs out of a clipped line.
        animate(targets, { opacity: [0, 1], y: ["105%", "0%"], duration: 1100, delay: stagger(70), ease: "outExpo" });
      } else {
        animate(targets, { opacity: [0, 1], y: [28, 0], duration: 800, delay: stagger(80), ease: EASE });
      }
    };

    const io = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const it = items.get(e.target);
          if (it) play(it);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );

    const register = (el: HTMLElement, kind: Item["kind"]) => {
      if (items.has(el) || el.hasAttribute("data-motion-done")) return;
      el.setAttribute("data-motion-done", "");
      const it: Item = { el, kind };
      items.set(el, it);
      // On screen or already scrolled past when found: show it now, never start it hidden.
      if (still || !io || !isBelow(el)) {
        if (kind === "block") el.setAttribute("data-in", "");
        it.done = true;
        return;
      }
      if (kind === "heading") {
        it.parts = splitHeading(el);
        utils.set(it.parts, { opacity: 0.15, y: "0.35em" });
      } else if (kind === "block" && el.hasAttribute("data-fx")) {
        utils.set(el, { opacity: 0, y: 28 });
      } else if (kind === "list") {
        utils.set(Array.from(el.children) as HTMLElement[], el.dataset.stagger === "rise" ? { opacity: 0, y: "105%" } : { opacity: 0, y: 28 });
      }
      io.observe(el);
    };

    const scan = (root: ParentNode = document) => {
      root.querySelectorAll<HTMLElement>(HEADINGS).forEach((h) => {
        if (h.id === "cta-title" || h.closest("[data-no-fill]")) return;
        register(h, "heading");
      });
      root.querySelectorAll<HTMLElement>(BLOCKS).forEach((b) => register(b, "block"));
      root.querySelectorAll<HTMLElement>(LISTS).forEach((l) => register(l, "list"));
    };

    // Safety net: once scrolling stops, finish anything on screen or scrolled past.
    const settle = () => {
      const vh = window.innerHeight;
      // At the very end of the page nothing can scroll further up, so show whatever is left.
      const atEnd = window.scrollY + vh >= document.documentElement.scrollHeight - 4;
      for (const it of items.values()) {
        if (it.done) continue;
        const r = it.el.getBoundingClientRect();
        if (r.bottom < 0) play(it, true);
        else if (r.top < vh || atEnd) play(it);
      }
    };
    let idle = 0;
    const onScroll = () => { clearTimeout(idle); idle = window.setTimeout(settle, 450); };

    // Pick up content rendered later (tab switches, client lists, route changes).
    let queued = false;
    const mo = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; scan(); });
    });

    // Micro: press in on pointer down, spring back on release.
    const onDown = (e: PointerEvent) => {
      if (still) return;
      const el = (e.target as Element | null)?.closest?.(PRESS) as HTMLElement | null;
      if (!el) return;
      animate(el, { scale: 0.96, duration: 120, ease: "outQuad" });
      const up = () => {
        animate(el, { scale: 1, duration: 600, ease: "outElastic(1, .5)" });
        window.removeEventListener("pointerup", up);
        window.removeEventListener("pointercancel", up);
      };
      window.addEventListener("pointerup", up);
      window.addEventListener("pointercancel", up);
    };

    scan();
    mo.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    document.addEventListener("pointerdown", onDown);
    idle = window.setTimeout(settle, 1200);

    return () => {
      // Anything still waiting (the footer wordmark, which stays across page changes, or a React
      // dev re-run) is handed back so the next run registers it again instead of leaving it hidden.
      for (const it of items.values()) if (!it.done) it.el.removeAttribute("data-motion-done");
      io?.disconnect();
      mo.disconnect();
      clearTimeout(idle);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [path]);

  return null;
}
