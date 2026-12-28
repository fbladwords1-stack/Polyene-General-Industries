import Image from "next/image";
import { CountUp } from "@/components/ui/CountUp";
import { Accent } from "@/components/ui/Accent";
import type { SiteText } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { MilestoneBars } from "@/components/sections/MilestoneBars";
import type { Milestone } from "@/types";
import styles from "./LegacyTeaser.module.css";

/**
 * "Our legacy" (Pactum split layout), edge to edge in a 2 x 2 checker:
 * light panel with the heading and two figures | tall photo
 * Below: the bar timeline of every milestone.
 */
export function LegacyTeaser({ milestones, text: t }: { milestones: Milestone[]; text: SiteText["about"]["legacy"] }) {
  return (
    <>
    <div className={styles.band} id="our-legacy">
    <section className={styles.section} aria-labelledby="legacy-teaser">
      <div className={`${styles.panel} ${styles.light}`}>
        <div className={styles.lightTop} data-reveal="" data-fx="0">
          <h2 id="legacy-teaser" className={styles.title}><Accent text={t.title} /></h2>
          <p className={styles.lead}>
            {t.text}
          </p>
        </div>
        <dl className={styles.figures} data-reveal="" data-fx="1">
          <div className={styles.figure}>
            <dt className={styles.figureValue}>{t.year}</dt>
            <dd className={styles.figureText}>{t.yearText}</dd>
          </div>
          <div className={styles.figure}>
            <dt className={styles.figureValue}><CountUp to={milestones.length} /></dt>
            <dd className={styles.figureText}>{t.countText}</dd>
          </div>
        </dl>
      </div>

      <div className={styles.photo} aria-hidden="true" data-reveal="" data-zoom="">
        <Image src={t.image.src} alt="" fill sizes="(min-width: 64em) 50vw, 100vw" className={styles.img} />
      </div>

    </section>
    </div>
    <Container className={styles.timeline}>
      <MilestoneBars
        milestones={milestones}
        label="Six decades, one plant"
        pinned
        tall
      />
    </Container>
    </>
  );
}
