"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { cx } from "@/lib/utils";
import type { NewsItem } from "@/types";
import { StoryCard } from "./NewsCard";
import styles from "./NewsList.module.css";

/** Filterable grid of photo cards, with topic filters and counts. */
export function NewsStories({
  items,
  title = "All stories",
  text = "Exhibitions, the Polyene Endowment Lecture, training programmes and company news.",
  filters = true,
  action,
}: {
  items: NewsItem[];
  title?: string;
  text?: string;
  filters?: boolean;
  action?: ReactNode;
}) {
  const kinds = useMemo(() => ["All", ...Array.from(new Set(items.map((n) => n.kind).filter(Boolean) as string[]))], [items]);
  const [kind, setKind] = useState("All");
  const shown = items.filter((n) => kind === "All" || n.kind === kind);
  const count = (k: string) => (k === "All" ? items.length : items.filter((n) => n.kind === k).length);

  return (
    <section className={styles.block} aria-labelledby="all-stories">
      <Container>
        <div className={styles.bar}>
          <div>
            <h2 id="all-stories" className={styles.headTitle}>{title}</h2>
            {text && <p className={styles.barText}>{text}</p>}
          </div>
          {action}
          {filters && (
            <div className={styles.filters} role="group" aria-label="Filter stories by type">
              {kinds.map((k) => (
                <button key={k} type="button" className={cx(styles.filter, kind === k && styles.filterOn)} aria-pressed={kind === k} onClick={() => setKind(k)}>
                  {k} <span className={styles.count}>{count(k)}</span>
                </button>
              ))}
            </div>
          )}
        </div>
        <ul className={styles.grid} role="list" data-stagger="">
          {shown.map((n) => <li key={n.slug}><StoryCard item={n} sizes="(min-width: 64em) 33vw, (min-width: 40em) 50vw, 100vw" /></li>)}
        </ul>
      </Container>
    </section>
  );
}
