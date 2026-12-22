"use client";

import { useEffect } from "react";
import { animate } from "animejs";
import { useInView } from "@/lib/hooks/useInView";

const format = (n: number) => Math.round(n).toLocaleString("en-IN");

/** Counts up to a number once it scrolls into view. Static with reduced motion. */
export function CountUp({ to }: { to: number }) {
  const { ref, inView } = useInView<HTMLSpanElement>();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!inView) { if (!reduced && ref.current) ref.current.textContent = "0"; return; }
    if (reduced) return;
    const counter = { v: 0 };
    const a = animate(counter, { v: to, duration: 1400, ease: "outExpo", onUpdate: () => { if (ref.current) ref.current.textContent = format(counter.v); } });
    return () => { a.pause(); };
  }, [inView, to]);

  return (
    <span ref={ref}>
      {format(to)}
    </span>
  );
}
