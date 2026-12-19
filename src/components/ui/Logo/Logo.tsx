import Image from "next/image";
import styles from "./Logo.module.css";

/** Polyene triangle mark with the company name beside it. */
export function Logo({ tone = "dark", compact = false }: { tone?: "dark" | "light"; compact?: boolean }) {
  return (
    <span className={`${styles.logo} ${tone === "light" ? styles.light : ""}`}>
      <Image src="/images/polyene-logo.png" alt="" width={251} height={240} priority className={styles.mark} />
      {!compact && (
        <span className={styles.word}>
          <span className={styles.name}>Polyene General Industries</span>
          <span className={styles.legal}>Pvt. Ltd.</span>
        </span>
      )}
    </span>
  );
}
