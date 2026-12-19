import { Reveal } from "@/components/ui/Reveal";
import styles from "./FactCards.module.css";

/** Key facts as a card grid: small orange label, bold value. */
export function FactCards({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl className={styles.grid}>
      {items.map((f, i) => (
        <Reveal key={f.label} index={i % 6} className={styles.card}>
          <dt className={styles.label}>{f.label}</dt>
          <dd className={styles.value}>{f.value}</dd>
        </Reveal>
      ))}
    </dl>
  );
}
