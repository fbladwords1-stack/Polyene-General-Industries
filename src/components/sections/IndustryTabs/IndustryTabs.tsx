"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { ImageAsset } from "@/types";
import { cx } from "@/lib/utils";
import styles from "./IndustryTabs.module.css";

export interface IndustryTab { slug: string; name: string; intro: string; need: string; image?: ImageAsset; products: { name: string; href: string }[] }

/** Industry tabs in a row; the chosen industry shows as a large white card: photo, need and product checklist. */
export function IndustryTabs({ items }: { items: IndustryTab[] }) {
  const [active, setActive] = useState(0);
  const base = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const it = items[active];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const next = e.key === "ArrowDown" || e.key === "ArrowRight" ? i + 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? i - 1 : null;
    if (next === null) return;
    e.preventDefault();
    const n = (next + items.length) % items.length;
    setActive(n);
    tabs.current[n]?.focus();
  };

  return (
    <div className={styles.wrap}>
      <div role="tablist" aria-label="Industries" className={styles.list}>
        {items.map((x, i) => (
          <button
            key={x.slug}
            ref={(el) => { tabs.current[i] = el; }}
            role="tab"
            type="button"
            id={`${base}-t${i}`}
            aria-selected={i === active}
            aria-controls={`${base}-p`}
            tabIndex={i === active ? 0 : -1}
            className={cx(styles.tab, i === active && styles.tabOn)}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            <span className={styles.tabName}>{x.name}</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${base}-p`} aria-labelledby={`${base}-t${active}`} className={styles.panel} key={it.slug}>
        <div className={styles.photo}>
          {it.image && <Image src={it.image.src} alt={it.image.alt} fill sizes="(min-width: 64em) 34vw, 100vw" className={styles.img} />}
        </div>
        <div className={styles.body}>
          <span className={styles.count} aria-hidden="true">{String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
          <h3 className={styles.name}>{it.name}</h3>
          <p className={styles.intro}>{it.need}</p>
          {it.products.length > 0 && (
            <ul className={styles.checks} role="list">
              {it.products.map((p) => (
                <li key={p.href}><Check size={15} strokeWidth={2.5} aria-hidden="true" className={styles.tick} /><Link href={p.href}>{p.name}</Link></li>
              ))}
            </ul>
          )}
          <Button href={`/industries/${it.slug}/`} arrow>View this industry</Button>
        </div>
      </div>
    </div>
  );
}
