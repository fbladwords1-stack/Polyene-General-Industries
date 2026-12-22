"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ProductArt } from "@/components/product/ProductArt";
import { cx } from "@/lib/utils";
import type { Milestone } from "@/types";
import styles from "./Timeline.module.css";

function Item({ m, index }: { m: Milestone; index: number }) {
  // Card and photo rise in through the site-wide MotionEngine, the photo a beat after the card.
  return (
    <li className={cx(styles.item, index % 2 === 1 && styles.right)}>
      <span className={styles.node} aria-hidden="true" />
      <div className={styles.card} data-fx="0">
        <p className={styles.year}>{m.year}</p>
        <h3 className={styles.title}>{m.title}</h3>
        <p className={styles.text}>{m.description}</p>
      </div>
      <div className={styles.media} data-fx="1" aria-hidden={m.image ? undefined : true}>
        {m.image ? (
          <Image src={m.image.src} alt={m.image.alt} width={m.image.width} height={m.image.height} sizes="(min-width: 64em) 40vw, 90vw" />
        ) : (
          m.art && <ProductArt kind={m.art} />
        )}
      </div>
    </li>
  );
}

/** Legacy showpiece: a vertical line draws with scroll; milestones rise in as they arrive. */
export function Timeline({ milestones }: { milestones: Milestone[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);

  // Line length follows scroll from when the list's top is 70% down the screen until its
  // bottom is 65% down, eased toward the target each frame. Reduced motion: drawn in full.
  useEffect(() => {
    const list = ref.current;
    const line = lineRef.current;
    if (!list || !line) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { line.style.setProperty("--p", "1"); return; }
    let shown = 0;
    let raf = 0;
    const target = () => {
      const r = list.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = r.top - vh * 0.7;
      const end = r.bottom - vh * 0.65;
      return Math.min(1, Math.max(0, -start / (end - start || 1)));
    };
    const tick = () => {
      const goal = target();
      shown += (goal - shown) * 0.18;
      if (Math.abs(goal - shown) < 0.001) shown = goal;
      line.style.setProperty("--p", shown.toFixed(4));
      raf = shown === goal ? 0 : requestAnimationFrame(tick);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <ol ref={ref} className={styles.timeline} role="list">
      <span className={styles.track} aria-hidden="true" />
      <span ref={lineRef} className={styles.line} aria-hidden="true" />
      {milestones.map((m, i) => (
        <Item key={`${m.year}-${m.title}`} m={m} index={i} />
      ))}
    </ol>
  );
}
