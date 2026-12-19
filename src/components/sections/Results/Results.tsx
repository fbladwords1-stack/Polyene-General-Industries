"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ImageAsset } from "@/types";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import styles from "./Results.module.css";

export interface ResultCard { title: string; text: string; stat: string; label: string; href: string; image: ImageAsset }

/** "Products at work" carousel: a dark text card beside a photo, with prev/next arrows (Manufact "Real results"). */
export function Results({ items }: { items: ResultCard[] }) {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((n) => (n + d + items.length) % items.length);
  const it = items[i];
  return (
    <div className={styles.wrap}>
      <div className={styles.head}>
        <Heading kicker="Real-world use" title="Our products at work on real sites" />
        <div className={styles.nav}>
          <button type="button" className={styles.navBtn} onClick={() => go(-1)} aria-label="Previous example"><ArrowLeft size={18} /></button>
          <button type="button" className={styles.navBtn} onClick={() => go(1)} aria-label="Next example"><ArrowRight size={18} /></button>
        </div>
      </div>

      <div className={styles.slide} key={i} aria-live="polite">
        <article className={styles.card}>
          <span className={styles.glow} aria-hidden="true" />
          <div className={styles.cardTop}>
            <h3 className={styles.title}>{it.title}</h3>
            <p className={styles.text}>{it.text}</p>
          </div>
          <div className={styles.cardBottom}>
            <div>
              <p className={styles.stat}>{it.stat}</p>
              <p className={styles.label}>{it.label}</p>
            </div>
            <Button href={it.href} variant="light" arrow>View product</Button>
          </div>
        </article>
        <div className={styles.photo}>
          <Image src={it.image.src} alt={it.image.alt} fill sizes="(min-width: 64em) 50vw, 100vw" className={styles.img} />
        </div>
      </div>

      <p className={styles.counter} aria-hidden="true">{String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</p>

    </div>
  );
}
