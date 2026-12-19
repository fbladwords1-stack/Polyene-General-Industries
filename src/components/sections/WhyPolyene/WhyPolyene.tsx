import Image from "next/image";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { sectionImages } from "@/content/images";
import styles from "./WhyPolyene.module.css";

const reasons = [
  { title: "Moulded in one piece", text: "Hollow products with no welded seams to fail." },
  { title: "Tested in-house", text: "Leak, drop, stacking and wall-thickness checks at every stage." },
  { title: "Prices and MOQ in the open", text: "List prices and minimum orders on every product page." },
  { title: "Systems that move with you", text: "Polychute and Polyfloat are reused from one site to the next." },
];

/** Full-width photo with a dark glass card and a checklist (Manufact "count on" section). */
export function WhyPolyene() {
  return (
    <section className={styles.section} aria-labelledby="why-title">
      <Image src={sectionImages.why.src} alt="" fill sizes="100vw" className={styles.bg} />
      <div className={styles.inner}>
        <div className={styles.card}>
          <p className={styles.chip}><span className={styles.square} aria-hidden="true" />Why Polyene</p>
          <h2 id="why-title" className={styles.title}>Products you can <span className="accent-word">count on</span></h2>
          <ul className={styles.list} role="list">
            {reasons.map((r) => (
              <li key={r.title} className={styles.item}>
                <Check size={18} strokeWidth={2.5} className={styles.tick} aria-hidden="true" />
                <span><strong className={styles.itemTitle}>{r.title}.</strong> {r.text}</span>
              </li>
            ))}
          </ul>
          <Button href="/about/" variant="cta" arrow>About the company</Button>
        </div>
      </div>
    </section>
  );
}
