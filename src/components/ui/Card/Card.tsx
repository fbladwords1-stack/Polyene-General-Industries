import Link from "next/link";
import type { ReactNode } from "react";
import { cx } from "@/lib/utils";
import styles from "./Card.module.css";

interface CardProps {
  href?: string;
  media?: ReactNode;
  eyebrow?: ReactNode;
  title: string;
  titleLevel?: 2 | 3;
  children?: ReactNode;
  footer?: ReactNode;
  className?: string;
}

/** Generic card. When `href` is set the whole card is one link (title is the accessible name). */
export function Card({ href, media, eyebrow, title, titleLevel = 3, children, footer, className }: CardProps) {
  const Title = `h${titleLevel}` as const;
  return (
    <article className={cx(styles.card, href && styles.linked, className)}>
      {media && <div className={styles.media}>{media}</div>}
      <div className={styles.body}>
        {eyebrow && <div className={styles.eyebrow}>{eyebrow}</div>}
        <Title className={styles.title}>
          {href ? (
            <Link href={href} className={styles.link}>
              {title}
            </Link>
          ) : (
            title
          )}
        </Title>
        {children && <div className={styles.text}>{children}</div>}
        {footer && <div className={styles.footer}>{footer}</div>}
      </div>
    </article>
  );
}
