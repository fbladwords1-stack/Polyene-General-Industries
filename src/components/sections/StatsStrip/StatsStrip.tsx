"use client";

import { useEffect, useRef } from "react";
import { useInView } from "@/lib/hooks/useInView";
import styles from "./StatsStrip.module.css";

export interface Stat {
  value: number;
  prefix?: string;
  suffix?: string; // e.g. "+"
  unit: string; // grey unit, e.g. "YRS"
  label: string;
}

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const format = (n: number) => Math.round(n).toLocaleString("en-IN");

function Counter({ stat, run }: { stat: Stat; run: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);

  // Start from 0 only while the number is off screen, so nothing visibly jumps.
  useEffect(() => {
    if (!run && !reduced() && ref.current) ref.current.textContent = "0";
  }, [run]);

  useEffect(() => {
    if (!run || reduced()) return;
    let stop: (() => void) | undefined;
    // Motion is loaded on demand, only on pages that show stats.
    import("motion").then(({ animate }) => {
      const controls = animate(0, stat.value, {
        duration: 1.4,
        ease: [0.22, 1, 0.36, 1],
        onUpdate: (v) => {
          if (ref.current) ref.current.textContent = format(v);
        },
      });
      stop = () => controls.stop();
    });
    return () => stop?.();
  }, [run, stat.value]);

  return (
    <span className={styles.value}>
      {stat.prefix}
      <span ref={ref}>{format(stat.value)}</span>
      {stat.suffix}
      <span className={styles.unit}> {stat.unit}</span>
    </span>
  );
}

/** Big stat callouts. Numbers count up once when the strip enters the viewport. */
export function StatsStrip({ stats }: { stats: Stat[] }) {
  const { ref, inView } = useInView<HTMLDListElement>({ threshold: 0.4 });
  return (
    <dl ref={ref} className={styles.strip}>
      {stats.map((stat) => (
        <div key={stat.label} className={styles.item}>
          <dt className={styles.label}>{stat.label}</dt>
          <dd>
            <Counter stat={stat} run={inView} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
