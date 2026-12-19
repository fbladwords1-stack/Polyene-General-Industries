import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { cx } from "@/lib/utils";
import styles from "./Section.module.css";

interface SectionProps {
  kicker?: string;
  title?: ReactNode;
  intro?: string;
  action?: ReactNode;
  children: ReactNode;
  tone?: "plain" | "surface" | "tint" | "navy" | "sheet";
  align?: "start" | "center";
  size?: "default" | "narrow" | "wide";
  spacing?: "default" | "tight" | "flush";
  id?: string;
  className?: string;
}

/** Standard page section: optional heading row, then content. */
export function Section({
  kicker, title, intro, action, children, tone = "sheet", align = "start", size = "default", spacing = "default", id, className,
}: SectionProps) {
  return (
    <section id={id} className={cx(styles.section, styles[tone], styles[spacing], align === "center" && styles.centered, className)}>
      <Container size={size}>
        {(title || kicker) && (
          <div className={styles.head}>
            <div className={styles.headText}>
              {title ? <Heading kicker={kicker} title={title} size="lg" align={align} /> : null}
              {intro && <p className={styles.intro}>{intro}</p>}
            </div>
            {action && <div className={styles.action}>{action}</div>}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
