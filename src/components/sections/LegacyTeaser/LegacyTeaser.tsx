import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { sectionImages } from "@/content/images";
import type { Milestone } from "@/types";
import styles from "./LegacyTeaser.module.css";

export function LegacyTeaser({ milestones }: { milestones: Milestone[] }) {
  return (
    <section className={styles.section} aria-labelledby="legacy-teaser">
      <Container>
        <div className={styles.head}>
          <Heading kicker="Our legacy" title={<span id="legacy-teaser">From blown film to debris chutes</span>} />
          <div className={styles.intro}>
            <p className={styles.lead}>
              Founded in Chennai in 1958, Polyene has moved from blown film to blow-moulded water pots, railway
              chutes, floating pumps and debris chutes for India&apos;s building sites.
            </p>
            <Button href="/about/#our-legacy" variant="secondary" arrow>See the full timeline</Button>
          </div>
        </div>

        <div className={styles.visual} aria-hidden="true">
          <div className={styles.parallax}>
            <Image src={sectionImages.legacy.src} alt="" fill sizes="(min-width: 82rem) 80rem, 100vw" className={styles.photo} />
          </div>
          <span className={styles.since}>Est. 1958, Chennai</span>
        </div>

        <ol className={styles.list} role="list">
          {milestones.slice(0, 4).map((m, i) => (
            <Reveal as="li" key={m.year} index={i} className={styles.item}>
              <span className={styles.year}>{m.year}</span>
              <span className={styles.title}>{m.title}</span>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
