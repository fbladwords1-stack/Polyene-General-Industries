"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { ProductArt } from "@/components/product/ProductArt";
import { useInView } from "@/lib/hooks/useInView";
import { cx } from "@/lib/utils";
import type { Milestone } from "@/types";
import styles from "./Timeline.module.css";

function Item({ m, index }: { m: Milestone; index: number }) {
  // Trigger near where the drawn line ends, so each milestone appears as the line reaches it.
  const { ref, inView } = useInView<HTMLLIElement>({ rootMargin: "0px 0px -35% 0px", threshold: 0 });
  return (
    <li ref={ref} data-reveal="" className={cx(styles.item, index % 2 === 1 && styles.right, inView && styles.visible)}>
      <span className={styles.node} aria-hidden="true" />
      <div className={styles.card}>
        <p className={styles.year}>{m.year}</p>
        <h3 className={styles.title}>{m.title}</h3>
        <p className={styles.text}>{m.description}</p>
      </div>
      <div className={styles.media} aria-hidden={m.image ? undefined : true}>
        {m.image ? (
          <Image src={m.image.src} alt={m.image.alt} width={m.image.width} height={m.image.height} sizes="(min-width: 64em) 40vw, 90vw" />
        ) : (
          m.art && <ProductArt kind={m.art} />
        )}
      </div>
    </li>
  );
}

/** Legacy showpiece: a vertical line draws with scroll; milestones fade in as it reaches them. */
export function Timeline({ milestones }: { milestones: Milestone[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 65%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <ol ref={ref} className={styles.timeline} role="list">
      <span className={styles.track} aria-hidden="true" />
      <motion.span className={styles.line} style={{ scaleY: reduce ? 1 : scaleY }} aria-hidden="true" />
      {milestones.map((m, i) => (
        <Item key={`${m.year}-${m.title}`} m={m} index={i} />
      ))}
    </ol>
  );
}
