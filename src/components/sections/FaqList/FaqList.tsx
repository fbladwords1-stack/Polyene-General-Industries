import type { Faq } from "@/types";
import styles from "./FaqList.module.css";

/** Numbered accordion using native <details>: keyboard and screen-reader friendly, no JS. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className={styles.list}>
      {faqs.map((f, i) => (
        <details key={f.question} className={styles.item}>
          <summary className={styles.summary}>
            <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
            <span className={styles.q}>{f.question}</span>
            <span className={styles.icon} aria-hidden="true" />
          </summary>
          <div className={styles.answer}>
            <p>{f.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
