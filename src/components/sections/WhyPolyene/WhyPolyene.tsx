import Image from "next/image";
import Link from "next/link";
import { sectionImages } from "@/content/images";
import styles from "./WhyPolyene.module.css";

const reasons = [
  { title: "Moulded in one piece", text: "Hollow products blow-moulded whole, with no welded seams to fail." },
  { title: "Tested in our own lab", text: "Leak, drop, stacking and wall-thickness checks before anything leaves the plant." },
  { title: "One maker, a wide range", text: "From 0.5 L cans to 260 L barrels, sharps collectors, chutes and floating docks." },
  { title: "Systems that move with you", text: "Polychute and Polyfloat are taken apart and reused from one site to the next." },
];

/**
 * Why Polyene (layout after Pactum's "challenges" block): wide photo, an orange card overlapping
 * its lower right corner and ending in a dark action bar, numbered reasons under the photo.
 */
export function WhyPolyene() {
  return (
    <section className={styles.section} aria-labelledby="why-title">
      <div className={styles.wrap}>
        <div className={styles.photo}>
          <Image src={sectionImages.why.src} alt="" fill sizes="(min-width: 64em) 90vw, 100vw" className={styles.img} />
        </div>

        <div className={styles.card}>
          <div className={styles.cardBody}>
            <p className={styles.kicker}><span className={styles.square} aria-hidden="true" />Why Polyene</p>
            <h2 id="why-title" className={styles.title}>Products you can count on</h2>
            <p className={styles.intro}>Blow-moulded in our own plant in Guindy, Chennai, since 1958, and tested in our own lab.</p>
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
          {reasons.map((r, i) => (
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
