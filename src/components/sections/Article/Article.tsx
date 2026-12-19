import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import styles from "./Article.module.css";

interface ArticleProps {
  paragraphs?: string[];
  sections?: { heading: string; body: string[] }[];
  children?: ReactNode;
}

/** Long-form reading layout for news items and legal pages. */
export function Article({ paragraphs = [], sections = [], children }: ArticleProps) {
  return (
    <Container size="narrow">
      <article className={styles.article}>
        {paragraphs.map((p) => <p key={p}>{p}</p>)}
        {sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            {s.body.map((p) => <p key={p}>{p}</p>)}
          </section>
        ))}
        {children}
      </article>
    </Container>
  );
}
