import Image from "next/image";
import { CountUp } from "@/components/ui/CountUp";
import { sectionImages } from "@/content/images";
import { Container } from "@/components/ui/Container";
import { MilestoneBars } from "@/components/sections/MilestoneBars";
import type { Milestone } from "@/types";
import styles from "./LegacyTeaser.module.css";

/**
 * "Our legacy" (Pactum split layout), edge to edge in a 2 x 2 checker:
 * light panel with the heading and two figures | tall photo
 * Below: the bar timeline of every milestone.
 */
export function LegacyTeaser({ milestones }: { milestones: Milestone[] }) {
  return (
    <>
    <div className={styles.band}>
    <section className={styles.section} aria-labelledby="legacy-teaser">
      <div className={`${styles.panel} ${styles.light}`}>
        <div className={styles.lightTop} data-reveal="" data-fx="0">
          <p className={styles.tag}><span className={styles.dot} aria-hidden="true" />Our legacy</p>
          <h2 id="legacy-teaser" className={styles.title}>From blown film to <span className="accent-word">debris chutes</span></h2>
          <p className={styles.lead}>
            Founded in Chennai in 1958, Polyene has moved from blown film to blow-moulded water pots, railway
            chutes, floating pumps and debris chutes for India&apos;s building sites.
          </p>
        </div>
        <dl className={styles.figures} data-reveal="" data-fx="1">
          <div className={styles.figure}>
            <dt className={styles.figureValue}>1958</dt>
            <dd className={styles.figureText}>{"Founded in Chennai by the late Mr\u00a0M.\u00a0Parthasarathy."}</dd>
          </div>
          <div className={styles.figure}>
            <dt className={styles.figureValue}><CountUp to={milestones.length} /></dt>
            <dd className={styles.figureText}>Milestones on our timeline, from film to chutes.</dd>
          </div>
        </dl>
      </div>

      <div className={styles.photo} aria-hidden="true" data-reveal="" data-zoom="">
        <Image src={sectionImages.legacy.src} alt="" fill sizes="(min-width: 64em) 50vw, 100vw" className={styles.img} />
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
