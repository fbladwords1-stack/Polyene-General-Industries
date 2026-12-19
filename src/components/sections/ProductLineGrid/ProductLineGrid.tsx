import Link from "next/link";
import Image from "next/image";
import { ProductArt } from "@/components/product/ProductArt";
import { Reveal } from "@/components/ui/Reveal";
import type { ProductLine } from "@/types";
import styles from "./ProductLineGrid.module.css";

interface ProductLineGridProps {
  lines: ProductLine[];
  counts?: Record<string, number>;
  headingLevel?: 2 | 3;
}

/** Product group cards (Monosuisse-style): photo, name, one line, link. */
export function ProductLineGrid({ lines, counts = {}, headingLevel = 3 }: ProductLineGridProps) {
  const Title = `h${headingLevel}` as const;
  return (
    <ul className={styles.grid} role="list">
      {lines.map((line, i) => (
        <Reveal as="li" key={line.slug} index={i % 4} className={styles.item}>
          <article className={styles.card}>
            <div className={styles.media}>
              {line.image ? (
                <Image src={line.image.src} alt={line.image.alt} width={line.image.width} height={line.image.height} sizes="(min-width: 64em) 33vw, 100vw" className={styles.image} />
              ) : (
                <div className={styles.artWrap}><ProductArt kind={line.art} /></div>
              )}
            </div>
            <div className={styles.body}>
              <p className={styles.meta}>
                <span>({String(i + 1).padStart(2, "0")})</span>
                {counts[line.slug] ? <span>{counts[line.slug]} {counts[line.slug] === 1 ? "product" : "products"}</span> : null}
              </p>
              <Title className={styles.title}>
                <Link href={`/products/${line.slug}/`} className={styles.link}>{line.name}</Link>
              </Title>
              <p className={styles.text}>{line.tagline}</p>
              <span className={styles.arrow} aria-hidden="true">
                <svg viewBox="0 0 20 20" width="18" height="18"><path d="M4 10h12m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
            </div>
          </article>
        </Reveal>
      ))}
    </ul>
  );
}
