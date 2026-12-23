import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { photos } from "@/content/images";
import styles from "./AboutIntro.module.css";

/**
 * "Who we are": photo on the left, a bold statement on the right.
 */
export function AboutIntro() {
  return (
    <section className={styles.section} aria-labelledby="about-intro" id="main-next">
      <Container>
        <div className={styles.top}>
          <div className={styles.side}>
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
      </Container>
    </section>
  );
}
