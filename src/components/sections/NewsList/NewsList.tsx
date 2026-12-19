import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import type { NewsItem } from "@/types";
import styles from "./NewsList.module.css";

export function NewsList({ items }: { items: NewsItem[] }) {
  return (
    <ul className={styles.list} role="list">
      {items.map((n, i) => (
        <Reveal as="li" key={n.slug} index={i % 4}>
          <article className={styles.row}>
            <p className={styles.date}>
              {n.date ? <time dateTime={n.date}>{n.dateLabel}</time> : n.dateLabel}
            </p>
            <div className={styles.text}>
              <h2 className={styles.title}>
                <Link href={`/resources/news-events/${n.slug}/`} className={styles.link}>{n.title}</Link>
              </h2>
              <p className={styles.summary}>{n.summary}</p>
            </div>
          </article>
        </Reveal>
      ))}
    </ul>
  );
}
