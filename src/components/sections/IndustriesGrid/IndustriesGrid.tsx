import Image from "next/image";
import Link from "next/link";
import { ProductArt } from "@/components/product/ProductArt";
import { Reveal } from "@/components/ui/Reveal";
import type { Industry } from "@/types";
import styles from "./IndustriesGrid.module.css";

export function IndustriesGrid({ industries, headingLevel = 3 }: { industries: Industry[]; headingLevel?: 2 | 3 }) {
  const Title = `h${headingLevel}` as const;
  return (
    <ul className={styles.grid} role="list">
      {industries.map((ind, i) => (
        <Reveal as="li" key={ind.slug} index={i % 4}>
          <article className={styles.tile}>
            <div className={styles.media}>
              {ind.image ? (
                <Image src={ind.image.src} alt={ind.image.alt} fill sizes="(min-width: 64em) 25vw, (min-width: 40em) 50vw, 100vw" className={styles.image} />
              ) : (
                <span className={styles.icon} aria-hidden="true"><ProductArt kind={ind.icon} /></span>
              )}
            </div>
            <Title className={styles.name}>
              <Link href={`/industries/${ind.slug}/`} className={styles.link}>{ind.name}</Link>
            </Title>
            <p className={styles.need}>{ind.need}</p>
          </article>
        </Reveal>
      ))}
    </ul>
  );
}
