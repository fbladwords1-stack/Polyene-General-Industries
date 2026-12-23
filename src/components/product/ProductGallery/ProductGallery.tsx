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

/** Main image with a column of thumbnails on its right; pointing at, focusing or clicking a thumbnail shows it. Falls back to an illustration. */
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
  const many = images.length > 1;
  return (
    <div className={cx(styles.wrap, many && styles.withThumbs)}>
      <div className={styles.main}>
        {images.map((img, i) => (
          <Image
            key={img.src}
            src={img.src}
            alt={i === active ? img.alt : ""}
            aria-hidden={i !== active}
            width={img.width}
            height={img.height}
            priority={i === 0}
            sizes="(min-width: 64em) 50vw, 100vw"
            className={cx(styles.image, i === active && styles.shown)}
          />
        ))}
        {many && <span className={styles.counter}>{String(active + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}</span>}
      </div>
      {many && (
        <ul className={styles.thumbs} role="list" aria-label="Product photos">
          {images.map((img, i) => (
            <li key={img.src}>
              <button
                type="button"
                className={cx(styles.thumb, i === active && styles.active)}
                aria-pressed={i === active}
                aria-label={`Show photo ${i + 1} of ${images.length}`}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
              >
                <Image src={img.src} alt="" width={160} height={160} sizes="96px" loading="eager" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
