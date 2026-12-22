"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ImageAsset, Milestone } from "@/types";
import styles from "./About.module.css";

/** One milestone at a time: photo + big year card, arrows, and a clickable year bar. No long scroll. */
export function Legacy({ milestones, images, intro }: { milestones: Milestone[]; images: Record<string, ImageAsset>; intro: string }) {
  const [i, setI] = useState(0);
  const go = (n: number) => setI((n + milestones.length) % milestones.length);
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section id="our-legacy" className={styles.legacy} aria-labelledby="legacy-title">
      <div className={styles.wrap}>
        <div className={`${styles.legacyTop} ${styles.fx}`} data-reveal="" data-fx="0">
          <div className={styles.legacyLeft}>
            <p className={styles.chip}><span className={styles.square} aria-hidden="true" />Our legacy</p>
          </div>
          <div className={styles.legacyRight}>
            <h2 id="legacy-title" className={styles.h2}>From blown film to <span className="accent-word">debris chutes</span></h2>
            <p className={styles.body}>{intro}</p>
          </div>
        </div>

        <div className={`${styles.mileCard} ${styles.fx}`} aria-live="polite" data-reveal="" data-fx="1">
          <div className={styles.milePhoto}>
            {milestones.map((x, n) => {
              const im = x.image ?? images[x.year];
              return im ? <Image key={x.year + x.title} src={im.src} alt={n === i ? im.alt : ""} fill loading="eager" sizes="(min-width: 64em) 40vw, 100vw" className={`${styles.img} ${styles.fade} ${n === i ? styles.fadeOn : ""}`} /> : null;
            })}
          </div>
          <div className={styles.mileBody}>
            {/* Every milestone sits in the same grid cell, so the card keeps the height of the longest one. */}
            <div className={styles.mileStack}>
              {milestones.map((x, n) => (
                <div key={x.year + x.title} className={`${styles.mileItem} ${n === i ? styles.mileItemOn : ""}`} aria-hidden={n !== i}>
                  <p className={styles.mileCount}>{pad(n + 1)} / {pad(milestones.length)}</p>
                  <p className={styles.mileYear}>{x.year}</p>
                  <h3 className={styles.h3}>{x.title}</h3>
                  <p className={styles.body}>{x.description}</p>
                </div>
              ))}
            </div>
            <div className={styles.mileNav}>
              <button type="button" className={styles.navBtn} onClick={() => go(i - 1)} aria-label="Previous milestone"><ArrowLeft size={18} /></button>
              <button type="button" className={`${styles.navBtn} ${styles.navBtnOn}`} onClick={() => go(i + 1)} aria-label="Next milestone"><ArrowRight size={18} /></button>
            </div>
          </div>
        </div>

        <ol className={`${styles.years} ${styles.fx}`} aria-label="Choose a year" data-reveal="" data-fx="2">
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
