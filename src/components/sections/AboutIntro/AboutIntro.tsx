import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Accent } from "@/components/ui/Accent";
import type { SiteText } from "@/content/site";
import styles from "./AboutIntro.module.css";

/**
 * "Who we are": photo on the left, a bold statement on the right.
 */
export function AboutIntro({ text: t }: { text: SiteText["home"]["who"] }) {
  return (
    <section className={styles.section} aria-labelledby="about-intro" id="main-next">
      <Container>
        <div className={styles.top}>
          <div className={styles.side}>
            <figure className={styles.photo}>
              <Image src={t.image.src} alt={t.image.alt} fill sizes="(min-width: 64em) 22vw, 100vw" className={styles.img} />
            </figure>
            <p className={styles.caption}>{t.caption}</p>
          </div>
          <div className={styles.main}>
            <Reveal as="h2" className={styles.statement}>
              <span id="about-intro"><Accent text={t.title} className={styles.accent} /></span>
            </Reveal>
            <p className={styles.lead}>
              {t.text}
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
