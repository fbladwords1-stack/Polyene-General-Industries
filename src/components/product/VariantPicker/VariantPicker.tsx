"use client";

import Image from "next/image";
import { ProductArt } from "@/components/product/ProductArt";
import { useState } from "react";
import type { Product } from "@/types";
import styles from "./VariantPicker.module.css";

/** Name without the line word, so tiles read "0.5 L", "5 L Picnic", "PolyLring 220 L", "Trocar". */
export function shortName(name: string) {
  const s = name
    .replace(/^Polysharps\s+/, "")
    .replace(/\s+(Jerry Can|Barrel|Collector|Wide-Mouth Container)$/, "")
    .trim();
  return s || name;
}

/** Same `sizes` as the product gallery, so warmed photos are the exact files the gallery shows. */
const GALLERY_SIZES = "(min-width: 64em) 45vw, 100vw";

/**
 * Picker under the product name: a photo tile for every item in the line, current one marked.
 * Tapping a tile swaps the product on this page (no URL change). The first time the pointer or
 * focus reaches the picker, every item's main photo is loaded in the background so switching is instant.
 */
export function VariantPicker({ current, items, lineName, onPick }: { current: Product; items: Product[]; lineName: string; onPick: (slug: string) => void }) {
  const [warm, setWarm] = useState(false);
  const sorted = [...items].sort((a, b) => (a.capacityLitres ?? 1e9) - (b.capacityLitres ?? 1e9));
  const sized = items.every((p) => typeof p.capacityLitres === "number");
  const label = sized ? "Choose a size" : `More in ${lineName}`;
  const heat = () => setWarm(true);
  return (
    <div className={styles.picker} role="group" aria-label={label} onPointerEnter={heat} onFocus={heat} onTouchStart={heat}>
      <p className={styles.label}>
        {label}
        <span className={styles.count}>{items.length} options</span>
      </p>
      <ul className={styles.list} role="list">
        {sorted.map((p) => {
          const on = p.slug === current.slug;
          const img = p.images[0];
          return (
            <li key={p.slug}>
              <button type="button" className={styles.tile} aria-pressed={on} title={p.name} onClick={() => onPick(p.slug)}>
                <span className={styles.thumb}>
                  {img ? <Image src={img.src} alt="" width={96} height={72} sizes="72px" /> : <ProductArt kind={p.art} className={styles.art} />}
                </span>
                <span className={styles.name}>{shortName(p.name)}</span>
              </button>
            </li>
          );
        })}
      </ul>
      {warm && (
        <div className={styles.warm} aria-hidden="true">
          {items.map((p) => p.images[0] && (
            <Image key={p.slug} src={p.images[0].src} alt="" width={p.images[0].width} height={p.images[0].height} sizes={GALLERY_SIZES} loading="eager" />
          ))}
        </div>
      )}
    </div>
  );
}
