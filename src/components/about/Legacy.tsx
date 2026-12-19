"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ImageAsset, Milestone } from "@/types";
import styles from "./About.module.css";

/** One milestone at a time: photo + big year card, arrows, and a clickable year bar. No long scroll. */
export function Legacy({ milestones, images, intro }: { milestones: Milestone[]; images: Record<string, ImageAsset>; intro: string }) {
  const [i, setI] = useState(0);
  const m = milestones[i];
  const go = (n: number) => setI((n + milestones.length) % milestones.length);
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section id="our-legacy" className={styles.legacy} aria-labelledby="legacy-title">
      <div className={styles.wrap}>
        <div className={styles.legacyTop}>
          <div className={styles.legacyLeft}>
            <p className={styles.chip}><span className={styles.square} aria-hidden="true" />Our legacy</p>
          </div>
          <div className={styles.legacyRight}>
            <h2 id="legacy-title" className={styles.h2}>From blown film to <span className="accent-word">debris chutes</span></h2>
            <p className={styles.body}>{intro}</p>
          </div>
        </div>

        <div className={styles.mileCard} aria-live="polite">
          <div className={styles.milePhoto}>
            {milestones.map((x, n) => {
              const im = x.image ?? images[x.year];
              return im ? <Image key={x.year + x.title} src={im.src} alt={n === i ? im.alt : ""} fill loading="eager" sizes="(min-width: 64em) 40vw, 100vw" className={`${styles.img} ${styles.fade} ${n === i ? styles.fadeOn : ""}`} /> : null;
            })}
          </div>
          <div className={styles.mileBody}>
            <p className={styles.mileCount}>{pad(i + 1)} / {pad(milestones.length)}</p>
            <p className={styles.mileYear}>{m.year}</p>
            <h3 className={styles.h3}>{m.title}</h3>
            <p className={styles.body}>{m.description}</p>
            <div className={styles.mileNav}>
              <button type="button" className={styles.navBtn} onClick={() => go(i - 1)} aria-label="Previous milestone"><ArrowLeft size={18} /></button>
              <button type="button" className={`${styles.navBtn} ${styles.navBtnOn}`} onClick={() => go(i + 1)} aria-label="Next milestone"><ArrowRight size={18} /></button>
            </div>
          </div>
        </div>

        <ol className={styles.years} aria-label="Choose a year">
          {milestones.map((x, n) => (
            <li key={x.year + x.title}>
              <button type="button" className={`${styles.yearBtn} ${n === i ? styles.yearOn : ""} ${n < i ? styles.yearPast : ""}`} onClick={() => setI(n)} aria-current={n === i ? "step" : undefined}>
                <span className={styles.yearDot} aria-hidden="true" />
                {x.year}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
