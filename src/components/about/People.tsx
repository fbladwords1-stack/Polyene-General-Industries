"use client";

import { useState } from "react";
import Image from "next/image";
import type { ImageAsset } from "@/types";
import styles from "./About.module.css";

export interface PersonRow { name: string; role: string; note: string; image: ImageAsset }

/** "Meet our people": heading + photo on the left (follows the hovered row), name / role / note rows on the right. */
export function People({ rows }: { rows: PersonRow[] }) {
  const [on, setOn] = useState(0);
  return (
    <section id="founders-people" className={styles.leaders} aria-labelledby="leaders-title">
      <div className={`${styles.wrap} ${styles.leadersGrid}`}>
        <div className={styles.leadersSide}>
          <p className={styles.chip}><span className={styles.square} aria-hidden="true" />Meet our people</p>
          <h2 id="leaders-title" className={styles.h2}>The people behind <span className="accent-word">Polyene</span></h2>
          <div className={styles.leadersPhoto}>
            {rows.map((r, n) => (
              <Image key={r.name} src={r.image.src} alt={n === on ? r.image.alt : ""} fill sizes="300px" className={`${styles.img} ${styles.fade} ${n === on ? styles.fadeOn : ""}`} />
            ))}
          </div>
        </div>
        <ul className={styles.peopleList} role="list">
          {rows.map((r, n) => (
            <li key={r.name} className={`${styles.person} ${n === on ? styles.personOn : ""}`} onMouseEnter={() => setOn(n)} onFocus={() => setOn(n)} tabIndex={0}>
              <h3 className={styles.personName}>{r.name}</h3>
              <p className={styles.personRole}>{r.role}</p>
              <p className={styles.personNote}>{r.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
