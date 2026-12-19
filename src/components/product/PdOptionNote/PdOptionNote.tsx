import Link from "next/link";
import { ProductArt } from "@/components/product/ProductArt";
import styles from "./PdOptionNote.module.css";

/** Shown only on the 5 L, 20 L and 35 L Stackable Jerry Can pages. */
export function PdOptionNote() {
  return (
    <aside className={styles.note} aria-label="Poly Dispenser option">
      <div className={styles.icon}><ProductArt kind="closure" /></div>
      <div>
        <p className={styles.title}>Can be used with Poly Dispenser</p>
        <p className={styles.text}>
          The PD pouring cap fits this can for an easier, steadier pour.{" "}
          <Link href="/products/closures/">See Closures</Link>
        </p>
      </div>
    </aside>
  );
}
