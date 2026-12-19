import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { cx } from "@/lib/utils";
import styles from "./Heading.module.css";

interface HeadingProps {
  kicker?: string;
  title: ReactNode;
  level?: 1 | 2 | 3;
  size?: "display" | "xl" | "lg" | "md";
  tone?: "dark" | "light";
  align?: "start" | "center";
  /** Mask reveal on scroll. Keep off for h1 (LCP must be visible on first paint). */
  reveal?: boolean;
  className?: string;
}

/** Colours the last word of a plain-text title orange. */
function accent(title: ReactNode) {
  if (typeof title !== "string") return title;
  const t = title.trim().replace(/\.$/, "");
  const i = t.lastIndexOf(" ");
  if (i < 0) return t;
  return (<>{t.slice(0, i + 1)}<span className="accent-word">{t.slice(i + 1)}</span></>);
}

/**
 * Section heading (Manufact style): a small tag with an orange square, then a
 * bold title whose last word is orange.
 */
export function Heading({
  kicker, title, level = 2, size = "xl", tone = "dark", align = "start", reveal = level !== 1, className,
}: HeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <div className={cx(styles.wrap, styles[tone], styles[align], className)}>
      {kicker && <p className={styles.chip}><span className={styles.square} aria-hidden="true" />{kicker.replace(/\.$/, "")}</p>}
      {reveal ? (
        <Reveal as={Tag} variant="mask" className={cx(styles.title, styles[size])}>{accent(title)}</Reveal>
      ) : (
        <Tag className={cx(styles.title, styles[size])}>{accent(title)}</Tag>
      )}
    </div>
  );
}
