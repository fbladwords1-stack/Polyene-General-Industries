"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Opening a link like /about/#endowment-lecture, the browser jumps before fonts
 * and photos above the target have loaded; they then push the target under the
 * fixed header. This lands on the target again once the page has settled.
 * The offset comes from each target's scroll-margin-top in CSS.
 */
export function HashScroll() {
  const pathname = usePathname();
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    let moved = false;
    const stop = () => { moved = true; };
    window.addEventListener("wheel", stop, { passive: true, once: true });
    window.addEventListener("touchstart", stop, { passive: true, once: true });
    window.addEventListener("keydown", stop, { once: true });
    const land = () => {
      if (moved) return;
      document.getElementById(id)?.scrollIntoView({ block: "start", behavior: "instant" });
    };
    const timers = [80, 400, 1200].map((t) => window.setTimeout(land, t));
    document.fonts?.ready.then(land);
    if (document.readyState !== "complete") window.addEventListener("load", land, { once: true });
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("load", land);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", stop);
    };
  }, [pathname]);
  return null;
}
