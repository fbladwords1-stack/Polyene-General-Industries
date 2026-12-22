"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Sets `inView` to true the first time the element reaches the viewport, then stops (each
 * element animates once). It can never stay hidden: anything already on screen or scrolled
 * past when mounted counts as seen, and once scrolling stops anything that has been reached
 * is marked seen even if the observer missed it (fast flicks, anchor jumps, pinned sections).
 */
export function useInView<T extends Element = HTMLDivElement>(
  options: IntersectionObserverInit = { rootMargin: "0px 0px -8% 0px", threshold: 0 },
) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || inView) return;
    const reached = () => node.getBoundingClientRect().top < window.innerHeight * 0.92;
    if (typeof IntersectionObserver === "undefined" || reached()) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) setInView(true);
    }, options);
    observer.observe(node);
    let idle = 0;
    const onScroll = () => {
      clearTimeout(idle);
      idle = window.setTimeout(() => { if (reached()) setInView(true); }, 450);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      clearTimeout(idle);
      window.removeEventListener("scroll", onScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return { ref, inView };
}
