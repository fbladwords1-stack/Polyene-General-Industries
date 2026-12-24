"use client";

import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";

let lastPath: string | null = null;
/** Section to glide to after the next page change (from a link like /about/x/#content). */
let pendingSection: string | null = null;
/** Set by in-page tab switches that only change the address (About sidebar): no page animation for that address. */
let quiet: { path: string; until: number } | null = null;
let clicksBound = false;

// useLayoutEffect warns on the server; it only matters in the browser.
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const easeOutQuart = (t: number) => 1 - (1 - t) ** 4;
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The next address change is an in-page tab switch, not a page change: skip the page animation. */
export function markQuietNavigation(path: string) {
  quiet = { path, until: performance.now() + 1000 };
}

/** Smoothly scroll the window to y over `ms`, stopping if the visitor scrolls themselves. */
export function glideTo(y: number, ms = 1100) {
  if (reduced()) { window.scrollTo(0, y); return; }
  const startY = window.scrollY;
  const dist = y - startY;
  if (Math.abs(dist) < 2) return;
  const t0 = performance.now();
  let stopped = false;
  const stop = () => { stopped = true; };
  window.addEventListener("wheel", stop, { once: true, passive: true });
  window.addEventListener("touchstart", stop, { once: true, passive: true });
  const step = (now: number) => {
    if (stopped) return;
    const t = Math.min(1, (now - t0) / ms);
    window.scrollTo(0, startY + dist * easeOutQuart(t));
    if (t < 1) requestAnimationFrame(step);
    else {
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
    }
  };
  requestAnimationFrame(step);
}

/** Where an element sits below the fixed header (scroll-padding-top), ignoring any entry lift on the page. */
export function sectionY(target: Element, wrap?: HTMLElement | null) {
  const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const lift = wrap ? new DOMMatrix(getComputedStyle(wrap).transform).m42 : 0;
  return target.getBoundingClientRect().top - lift + window.scrollY - offset;
}

/**
 * Page change, after the reference site: the new page rises about 40px while it fades in.
 * Runs on every address change (also between pages that share a layout, like two About pages),
 * except the first load (the LCP element is never hidden) and in-page tab switches.
 * A link with a #section starts at the top, then glides down to that section clear of the header.
 * Reduced motion: no animation, and sections are jumped to instantly.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const router = useRouter();
  const path = usePathname();
  const ref = useRef<HTMLDivElement>(null);

  // Links to a #section on another page: Next.js would jump to the section several times while the
  // page loads, which fights the glide. So go to the page without the hash and glide here instead.
  useEffect(() => {
    if (clicksBound) return;
    clicksBound = true;
    document.addEventListener(
      "click",
      (e) => {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const link = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
        if (!link || link.target === "_blank" || link.hasAttribute("download")) return;
        const url = new URL(link.href, window.location.href);
        if (url.origin !== window.location.origin || !url.hash) return;
        const id = decodeURIComponent(url.hash.slice(1));
        e.preventDefault();
        // The click still reaches menus and the search popup, so they can close themselves;
        // next/link skips its own navigation once the default is prevented.
        if (url.pathname === window.location.pathname) {
          // Same page: just glide to the section.
          const target = document.getElementById(id);
          if (target) glideTo(sectionY(target));
          window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
          return;
        }
        pendingSection = id;
        router.push(url.pathname + url.search);
      },
      true,
    );
  }, [router]);

  useIsoLayoutEffect(() => {
    const wrap = ref.current;
    // A real page change (not the first load, and not React's dev re-run of the same one).
    const changed = lastPath !== null && lastPath !== path;
    lastPath = path;
    if (changed) {
      const isQuiet = quiet && quiet.path === path && performance.now() < quiet.until;
      quiet = null;
      if (!isQuiet && wrap && !reduced()) {
        wrap.animate(
          [{ opacity: 0, transform: "translateY(40px)" }, { opacity: 1, transform: "none" }],
          { duration: 1100, delay: 80, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "backwards" },
        );
      }
      if (pendingSection) window.scrollTo(0, 0);
    }

    // Glide to the section a link asked for. pendingSection is only cleared once the glide starts,
    // so a run that is cancelled (dev re-run) leaves it for the next run to pick up.
    const id = pendingSection;
    const target = id ? document.getElementById(id) : null;
    if (!target || !id) return;
    const go = () => {
      pendingSection = null;
      glideTo(sectionY(target, wrap), 1000);
      window.history.replaceState(window.history.state, "", `${window.location.pathname}${window.location.search}#${id}`);
    };
    if (reduced()) { go(); return; }
    const timer = window.setTimeout(go, 220);
    return () => window.clearTimeout(timer);
  }, [path]);

  return <div ref={ref} data-page="">{children}</div>;
}
