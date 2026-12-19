"use client";

import Image from "next/image";
import { useState } from "react";
import { ProductArt } from "@/components/product/ProductArt";
import { cx } from "@/lib/utils";
import type { ArtKind, ImageAsset } from "@/types";
import styles from "./ProductGallery.module.css";

interface ProductGalleryProps {
  images: ImageAsset[];
  art: ArtKind;
  name: string;
}

/** Main image with thumbnails. Falls back to a neutral illustration. */
export function ProductGallery({ images, art, name }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  if (!images.length) {
    return (
      <div className={styles.main}>
        <ProductArt kind={art} className={styles.art} label={`Illustration of ${name}. Product photo to follow.`} />
        <p className={styles.note}>Photo coming soon</p>
      </div>
    );
  }
  const current = images[active];
  return (
    <div className={styles.wrap}>
      <div className={styles.main}>
        <Image
          src={current.src}
          alt={current.alt}
          width={current.width}
          height={current.height}
          priority
          sizes="(min-width: 64em) 50vw, 100vw"
          className={styles.image}
        />
      </div>
      {images.length > 1 && (
        <ul className={styles.thumbs} role="list" aria-label="Product photos">
          {images.map((img, i) => (
            <li key={img.src}>
              <button
                type="button"
                className={cx(styles.thumb, i === active && styles.active)}
                aria-pressed={i === active}
                aria-label={`Show photo ${i + 1}: ${img.alt}`}
                onClick={() => setActive(i)}
              >
                <Image src={img.src} alt="" width={120} height={120} sizes="120px" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
