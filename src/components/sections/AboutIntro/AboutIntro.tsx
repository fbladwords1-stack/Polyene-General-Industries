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
 * "Who we are": tag and photo on the left, a bold statement on the right,
 * then four stepped figures (Pactum layout).
 */
export function AboutIntro({ lineCount, productCount }: { lineCount: number; productCount: number }) {
  const stats: { label: string; count?: number; suffix?: string; text?: string; note: string }[] = [
    { label: "Since 1958", count: 60, suffix: "+", note: "Years of HDPE moulding in Chennai, family run from the start." },
    { label: "Product lines", count: lineCount, note: "Lines for industry, hospitals, water and building sites." },
    { label: "Products", count: productCount, suffix: "+", note: "Products in the range, from small cans to chute segments." },
    { label: "Polychute", count: 12, note: "Cities where our debris chutes are in use on site." },
  ];
  return (
    <section className={styles.section} aria-labelledby="about-intro" id="main-next">
      <Container>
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

        {/* Pactum stepped figures on a light band: a soft peach top panel steps down to an orange
            rule that grows across, then the figure counts up and the note sits at the foot. */}
        <ul className={styles.stats} role="list" data-reveal="" data-fx="0">
          {stats.map((s, i) => (
            <li key={s.label} className={styles.stat} data-step={i}>
              <span className={styles.panel}><span className={styles.statLabel}>{s.label}</span></span>
              <span className={styles.rule} aria-hidden="true" />
              <span className={styles.value}>{s.count !== undefined ? <><CountUp to={s.count} />{s.suffix}</> : s.text}</span>
              <span className={styles.text}>{s.note}</span>
            </li>
          ))}
        </ul>
        <p className={styles.statsNote}>Every product is made and checked at our plant in Guindy, Chennai.</p>
      </Container>
    </section>
  );
}
