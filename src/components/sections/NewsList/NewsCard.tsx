import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { cx } from "@/lib/utils";
import type { NewsItem } from "@/types";
import styles from "./NewsList.module.css";

export const href = (n: NewsItem) => `/resources/news-events/${n.slug}/`;

export function Swap({ size = 18 }: { size?: number }) {
  return (
    <span className="arrow-swap" aria-hidden="true">
      <ArrowUpRight size={size} strokeWidth={2} />
      <ArrowUpRight size={size} strokeWidth={2} />
    </span>
  );
}

/** Type with a small orange dot, and the date with a calendar icon. */
export function Meta({ item, light = false }: { item: NewsItem; light?: boolean }) {
  return (
    <div className={cx(styles.meta, light && styles.metaLight)}>
      {item.kind && <span className={styles.kind}>{item.kind}</span>}
      <span className={styles.when}>
        <CalendarDays size={14} strokeWidth={1.75} aria-hidden="true" />
        {item.date ? <time dateTime={item.date}>{item.dateLabel}</time> : item.dateLabel}
      </span>
    </div>
  );
}

/** Photo card: image on top, type and date, title, two-line summary. The whole card is one link. */
export function StoryCard({ item, sizes = "(min-width: 64em) 25vw, (min-width: 40em) 50vw, 100vw" }: { item: NewsItem; sizes?: string }) {
  return (
    <article className={styles.card}>
      <div className={styles.cardMedia}>
        {item.cover && <Image src={item.cover.src} alt="" fill sizes={sizes} className={styles.img} />}
        <span className={styles.cardChip} aria-hidden="true"><Swap size={16} /></span>
      </div>
      <Meta item={item} />
      <h3 className={styles.cardTitle}>
        <Link href={href(item)} className={styles.link}>{item.title}</Link>
      </h3>
      <p className={styles.cardSummary}>{item.summary}</p>
    </article>
  );
}

/** Small row: square thumbnail, type, title. */
export function CompactItem({ item }: { item: NewsItem }) {
  return (
    <article className={styles.compact}>
      <div className={styles.thumb}>
        {item.cover && <Image src={item.cover.src} alt="" fill sizes="80px" className={styles.img} />}
      </div>
      <div className={styles.compactBody}>
        {item.kind && <span className={styles.kind}>{item.kind}</span>}
        <h3 className={styles.compactTitle}>
          <Link href={href(item)} className={styles.link}>{item.title}</Link>
        </h3>
      </div>
    </article>
  );
}
