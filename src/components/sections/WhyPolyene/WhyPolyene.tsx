import Image from "next/image";
import Link from "next/link";
import { Accent } from "@/components/ui/Accent";
import type { SiteText } from "@/content/site";
import styles from "./WhyPolyene.module.css";

/**
 * Why Polyene (layout after Pactum's "challenges" block): wide photo, an orange card overlapping
 * its lower right corner and ending in a dark action bar, numbered reasons under the photo.
 */
export function WhyPolyene({ text: t }: { text: SiteText["home"]["why"] }) {
  return (
    <section className={styles.section} aria-labelledby="why-title">
      <div className={styles.wrap}>
        <div className={styles.photo}>
          <Image src={t.image.src} alt="" fill sizes="(min-width: 64em) 90vw, 100vw" className={styles.img} />
        </div>

        <div className={styles.card}>
          <div className={styles.cardBody}>
            <h2 id="why-title" className={styles.title}><Accent text={t.title} /></h2>
            <p className={styles.intro}>{t.text}</p>
          </div>
          <Link href="/about/" className={styles.bar}>
            About the company
            <span className={styles.chip} aria-hidden="true">
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none">
                <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </Link>
        </div>

        <ol className={styles.reasons} role="list" data-stagger="">
          {t.reasons.map((r, i) => (
            <li key={r.title} className={styles.reason}>
              <span className={styles.num} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h3 className={styles.reasonTitle}>{r.title}</h3>
              <p className={styles.reasonText}>{r.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
