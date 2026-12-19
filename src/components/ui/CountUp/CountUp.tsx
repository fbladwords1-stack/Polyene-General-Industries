"use client";

import { useEffect } from "react";
import { useInView } from "@/lib/hooks/useInView";

const format = (n: number) => Math.round(n).toLocaleString("en-IN");

/** Counts up to a number once it scrolls into view. Static with reduced motion. */
export function CountUp({ to }: { to: number }) {
  const { ref, inView } = useInView<HTMLSpanElement>();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!inView) { if (!reduced && ref.current) ref.current.textContent = "0"; return; }
    if (reduced) return;
    let stop: (() => void) | undefined;
    import("motion").then(({ animate }) => {
      const c = animate(0, to, { duration: 1.4, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => { if (ref.current) ref.current.textContent = format(v); } });
      stop = () => c.stop();
    });
    return () => stop?.();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {format(to)}
    </span>
  );
}
