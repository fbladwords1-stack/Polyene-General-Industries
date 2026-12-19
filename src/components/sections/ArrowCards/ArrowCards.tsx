import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import type { ImageAsset } from "@/types";
import styles from "./ArrowCards.module.css";

interface Card { label: string; href: string; description: string; image?: ImageAsset }

/** Two-line heading (second line led by an orange arrow), then photo cards. */
export function ArrowCards({ line1, line2, note, cta, cards }: {
  line1: string; line2: string; note?: string; cta?: { label: string; href: string }; cards: Card[];
}) {
  return (
    <section className={styles.section}>
      <Container>
        <div className={styles.head}>
          <h2 className={styles.title}>
            <span className={styles.line}>{line1}</span>
            <span className={styles.line}><ArrowRight className={styles.arrow} aria-hidden="true" strokeWidth={2.25} />{line2}</span>
          </h2>
          {cta && <Button href={cta.href} variant="primary" arrow>{cta.label}</Button>}
        </div>
        {note && <p className={styles.note}>{note}</p>}
        <ul className={styles.grid} role="list">
          {cards.map((c) => (
            <li key={c.href}>
              <Link href={c.href} className={styles.card}>
                {c.image && (
                  <span className={styles.photo}>
                    <Image src={c.image.src} alt="" fill sizes="(min-width: 64em) 30vw, (min-width: 40em) 45vw, 100vw" className={styles.img} />
                  </span>
                )}
                <span className={styles.row}>
                  <span className={styles.name}>{c.label}</span>
                  <span className={styles.plus} aria-hidden="true"><Plus size={18} /></span>
                </span>
                <span className={styles.desc}>{c.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
