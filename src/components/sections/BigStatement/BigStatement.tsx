import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./BigStatement.module.css";

interface Meta { tag: string; value: string; text: string }

/**
 * Label on the left, a two-tone statement on the right (ink fading to grey),
 * then short facts in thin divided columns. Same layout as the stats band.
 */
export function BigStatement({ label, strong, soft, meta }: { label: string; strong: string; soft: string; meta?: Meta[] }) {
  return (
    <section className={styles.section}>
      <Container className={styles.inner}>
        <div className={styles.top}>
          <p className={styles.label}>{label}</p>
          <Reveal as="h2" className={styles.text}>
            <span className={styles.strong}>{strong}</span> <span className={styles.soft}>{soft}</span>
          </Reveal>
        </div>
        {meta && (
          <dl className={styles.cols}>
            {meta.map((m, i) => (
              <div key={m.tag} className={styles.col}>
                <dt className={styles.tag}>{m.tag}</dt>
                <dd className={styles.value}>{m.value}</dd>
                <span className={styles.colText}>{m.text}</span>
                <span className={styles.index}>{String(i + 1).padStart(2, "0")}</span>
              </div>
            ))}
          </dl>
        )}
      </Container>
    </section>
  );
}
