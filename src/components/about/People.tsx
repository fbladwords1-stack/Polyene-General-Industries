"use client";

import { useState } from "react";
import Image from "next/image";
import type { ImageAsset } from "@/types";
import styles from "./People.module.css";

export interface PersonRow { name: string; role: string; note: string; image: ImageAsset }

/**
 * "Meet our people" (Pactum team layout): small label left, large heading right;
 * then a tall portrait on the left that swaps to the hovered or focused row,
 * and the list on the right (name, role, note). The active row is dark and underlined.
 */
export function People({ rows }: { rows: PersonRow[] }) {
  const [on, setOn] = useState(0);
  return (
    <section id="founders-people" className={styles.section} aria-labelledby="leaders-title">
      <div className={styles.wrap}>
        <div className={styles.head} data-reveal="" data-fx="0">
          <p className={styles.tag}><span className={styles.dot} aria-hidden="true" />Meet our people</p>
          <h2 id="leaders-title" className={styles.title}>The people behind Polyene, from the founder to the <span className="accent-word">quality lab</span>.</h2>
        </div>
        <div className={styles.grid}>
          <div className={styles.photo} data-reveal="" data-fx="0">
            {rows.map((r, n) => (
              <Image key={r.name} src={r.image.src} alt={n === on ? r.image.alt : ""} fill sizes="(min-width: 64em) 33vw, 100vw" className={`${styles.img} ${n === on ? styles.imgOn : ""}`} />
            ))}
          </div>
          <ul className={styles.list} role="list" data-reveal="" data-fx="1">
            {rows.map((r, n) => (
              <li
                key={r.name}
                className={`${styles.row} ${n === on ? styles.rowOn : ""}`}
                onMouseEnter={() => setOn(n)}
                onFocus={() => setOn(n)}
                tabIndex={0}
              >
                <h3 className={styles.name}>{r.name}</h3>
                <p className={styles.role}>{r.role}</p>
                <p className={styles.note}>{r.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
