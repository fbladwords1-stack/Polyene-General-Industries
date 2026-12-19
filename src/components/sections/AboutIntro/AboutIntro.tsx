import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import { photos } from "@/content/images";
import styles from "./AboutIntro.module.css";

/**
 * "Who we are" (Manufact layout): tag and one photo on the left, a bold statement
 * with orange words on the right, then three circles with key facts.
 */
export function AboutIntro({ lineCount }: { lineCount: number }) {
  return (
    <section className={styles.section} aria-labelledby="about-intro" id="main-next">
      <Container size="wide">
        <div className={styles.top}>
          <div className={styles.side}>
            <p className={styles.chip}><span className={styles.square} aria-hidden="true" />Who we are</p>
            <figure className={styles.photo}>
              <Image src={photos.machineRow.src} alt={photos.machineRow.alt} fill sizes="(min-width: 64em) 22vw, 100vw" className={styles.img} />
            </figure>
            <p className={styles.caption}>Our plant in Guindy, Chennai</p>
          </div>
          <div className={styles.main}>
            <Reveal as="h2" className={styles.statement}>
              <span id="about-intro">One process, one plant, and a single focus on </span>
              <span className={styles.accent}>one-piece HDPE</span> products.
            </Reveal>
            <p className={styles.lead}>
              From small cans to the segments of a debris chute, every product is made and checked in-house before it
              ships to builders, hospitals and manufacturers across India.
            </p>
            <div className={styles.actions}>
              <Button href="/about/" arrow>Learn more about us</Button>
              <Link href="/resources/brochure-catalogue/" className={styles.textLink}>
                Brochure and catalogue <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <ul className={styles.circles} role="list">
          <li className={`${styles.circle} ${styles.white}`}>
            <span className={styles.brand}>POLYENE</span>
            <span className={styles.value}><CountUp to={60} />+</span>
            <span className={styles.text}>Years of HDPE blow moulding in Chennai</span>
          </li>
          <li className={`${styles.circle} ${styles.photoCircle}`} aria-hidden="true">
            <Image src={photos.largeMachine.src} alt="" fill sizes="(min-width: 64em) 30vw, 80vw" className={styles.img} />
          </li>
          <li className={`${styles.circle} ${styles.orange}`}>
            <span className={styles.small}>// Cans to chutes //</span>
            <span className={styles.value}><CountUp to={lineCount} /></span>
            <span className={styles.text}>Product lines for industry, hospitals and building sites</span>
          </li>
        </ul>
      </Container>
    </section>
  );
}
