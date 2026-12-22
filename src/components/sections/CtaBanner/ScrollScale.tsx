"use client";

import { useEffect } from "react";

/**
 * Pactum "Let's talk" motion: the heading starts at twice its size when the band
 * enters from the bottom of the screen and shrinks to full size, in step with the
 * scroll, by the time the band reaches the top. Off with reduced motion.
 */
export function ScrollScale({ target }: { target: string }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = document.getElementById(target);
    const box = el?.closest("section");
    if (!el || !box) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const top = box.getBoundingClientRect().top;
      const p = Math.min(1, Math.max(0, top / window.innerHeight)); // 1 at the bottom edge, 0 at the top
      el.style.setProperty("--scroll-scale", String(1 + p));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [target]);
  return null;
}
