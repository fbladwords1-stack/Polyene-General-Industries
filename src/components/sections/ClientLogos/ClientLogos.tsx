import Image from "next/image";
import Link from "next/link";
import type { Client } from "@/types";
import styles from "./ClientLogos.module.css";

/**
 * Static client grid with square, bordered cells.
 * Logo files: [CLIENT TO PROVIDE]. Names show as wordmarks until then.
 * The last cell invites an enquiry so the grid always fills its rows.
 */
export function ClientLogos({ clients, label = "Clients", showCta = true }: { clients: Client[]; label?: string; showCta?: boolean }) {
  return (
    <ul className={styles.grid} role="list" aria-label={label}>
      {clients.map((c) => (
        <li key={c.name} className={styles.cell}>
          {c.logo ? (
            <Image src={c.logo.src} alt={c.name} width={c.logo.width} height={c.logo.height} className={styles.logo} />
          ) : (
            <span className={styles.word}>{c.name}</span>
          )}
          {c.sector && <span className={styles.sector}>{c.sector}</span>}
        </li>
      ))}
      {showCta && (
        <li className={`${styles.cell} ${styles.cta}`}>
          <Link href="/request-a-quote/" className={styles.ctaLink}>
            Your project next
            <span aria-hidden="true" className={styles.arrow}>
              <svg viewBox="0 0 16 16" width="16" height="16" fill="none">
                <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </Link>
        </li>
      )}
    </ul>
  );
}
