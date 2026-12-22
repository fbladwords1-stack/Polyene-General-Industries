import Image from "next/image";
import Link from "next/link";
import type { ImageAsset } from "@/types";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./LinkGrid.module.css";

export interface LinkGridItem {
  label: string;
  href: string;
  description?: string;
  image?: ImageAsset;
  /** Small photo shown at the top of the card, in place of the number. */
  thumb?: ImageAsset;
}

/** Numbered grid of links to sub-pages. */
export function LinkGrid({ items, headingLevel = 2 }: { items: LinkGridItem[]; headingLevel?: 2 | 3 }) {
  const Title = `h${headingLevel}` as const;
  return (
    <ul className={styles.grid} role="list" data-stagger="">
      {items.map((item, i) => (
        <Reveal as="li" key={item.href} index={i % 3}>
          <article className={item.image ? `${styles.card} ${styles.withImage}` : styles.card}>
            {item.image && (
              <div className={styles.media}>
                <Image src={item.image.src} alt="" fill sizes="(min-width: 64em) 30vw, (min-width: 40em) 45vw, 100vw" className={styles.image} />
              </div>
            )}
            {item.thumb ? (
              <div className={styles.thumb}>
                <Image src={item.thumb.src} alt="" fill sizes="80px" className={styles.thumbImg} />
              </div>
            ) : (
              <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
            )}
            <Title className={styles.title}>
              <Link href={item.href} className={styles.link}>{item.label}</Link>
            </Title>
            {item.description && <p className={styles.text}>{item.description}</p>}
            <span className={styles.arrow} aria-hidden="true">
              <svg viewBox="0 0 20 20" width="16" height="16"><path d="M4 10h12m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </article>
        </Reveal>
      ))}
    </ul>
  );
}
