import Image from "next/image";
import { Container } from "@/components/ui/Container";
import type { ImageAsset } from "@/types";
import styles from "./PosterHeading.module.css";

/** Giant two-line heading with a photo set between the lines and short notes beside it. */
export function PosterHeading({ top, bottom, image, left, right }: { top: string; bottom: string; image: ImageAsset; left: string; right: string }) {
  return (
    <section className={styles.section}>
      <Container>
        <h2 className={styles.heading}>
          <span className={styles.top}>{top}</span>
          <span className={styles.middle}>
            <span className={styles.note}>{left}</span>
            <span className={styles.photo}>
              <Image src={image.src} alt={image.alt} fill sizes="(min-width: 64em) 40vw, 90vw" className={styles.img} />
            </span>
            <span className={`${styles.note} ${styles.noteRight}`}>{right}</span>
          </span>
          <span className={styles.bottom}>{bottom}</span>
        </h2>
      </Container>
    </section>
  );
}
