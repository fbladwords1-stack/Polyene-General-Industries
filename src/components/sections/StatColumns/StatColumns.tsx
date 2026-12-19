import { Container } from "@/components/ui/Container";
import { CountUp } from "@/components/ui/CountUp";
import styles from "./StatColumns.module.css";

interface Col { tag: string; value: number; suffix?: string; title: string; text: string }

/** Colour-wash band: label and lead on top, tall stat columns with dividers below. */
export function StatColumns({ label, lead, cols }: { label: string; lead: string; cols: Col[] }) {
  return (
    <section className={styles.section}>
      <span className={styles.wash} aria-hidden="true" />
      <Container className={styles.inner}>
        <div className={styles.top}>
          <p className={styles.label}>{label}</p>
          <h2 className={styles.lead}>{lead}</h2>
        </div>
        <dl className={styles.cols}>
          {cols.map((c, i) => (
            <div key={c.tag} className={styles.col}>
              <span className={styles.tag}>{c.tag}</span>
              <dd className={styles.value}><CountUp to={c.value} />{c.suffix}</dd>
              <dt className={styles.title}>{c.title}</dt>
              <span className={styles.text}>{c.text}</span>
              <span className={styles.index}>{String(i + 1).padStart(2, "0")}</span>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
