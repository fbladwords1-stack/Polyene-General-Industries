import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Accent } from "@/components/ui/Accent";
import type { ImageAsset } from "@/types";
import { RangeLines } from "./RangeLines";
import styles from "./MadeHere.module.css";

interface LineItem { name: string; text: string; href: string; image?: ImageAsset }

/**
 * "What we make": a photo-led bento grid. The first line leads as a large
 * tile, the others are photo tiles with the name over the picture, and a line-drawn
 * tile with the range size closes the grid.
 */
export function MadeHere({ title, figure, figureText, items }: { title: string; figure: string; figureText: string; items: LineItem[] }) {
  return (
    <section className={styles.section} aria-labelledby="made-title">
      <Container>
        <div className={styles.head}>
          <h2 id="made-title" className={styles.title}>
            <Accent text={title} />
          </h2>
        </div>
        <ul className={styles.grid} role="list">
          {items.map((it, i) => (
            <li key={it.href} className={styles.cell} data-lead={i === 0 ? "" : undefined} data-reveal="" data-fx={i % 4}>
              <Link href={it.href} className={styles.card}>
                {it.image && <Image src={it.image.src} alt="" fill sizes={i === 0 ? "(min-width: 64em) 48vw, 100vw" : "(min-width: 64em) 24vw, 50vw"} className={styles.img} />}
                <span className={styles.shade} aria-hidden="true" />
                <span className={styles.num} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <span className={styles.go} aria-hidden="true"><span className="arrow-swap" aria-hidden="true"><ArrowUpRight size={18} strokeWidth={2} /><ArrowUpRight size={18} strokeWidth={2} /></span></span>
                <span className={styles.body}>
                  <span className={styles.name}>{it.name}</span>
                  <span className={styles.text}>{it.text}</span>
                </span>
              </Link>
            </li>
          ))}
          <li className={`${styles.cell} ${styles.more}`} data-reveal="" data-fx="3">
            <RangeLines />
            <div className={styles.glass}>
              <p className={styles.moreText}><strong className={styles.figure}>{figure}</strong> {figureText}</p>
              <Button href="/products/" arrow>All products</Button>
            </div>
          </li>
        </ul>
      </Container>
    </section>
  );
}
