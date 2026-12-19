import Link from "next/link";
import Image from "next/image";
import { ProductArt } from "@/components/product/ProductArt";
import { Badge } from "@/components/ui/Badge";
import { formatINR } from "@/lib/utils";
import type { Product } from "@/types";
import styles from "./ProductCard.module.css";

/**
 * Product card. Same reading order as the home product line cards:
 * photo, meta (capacity and price), name, one line, arrow.
 */
export function ProductCard({ product, headingLevel = 3 }: { product: Product; headingLevel?: 2 | 3 }) {
  const Title = `h${headingLevel}` as const;
  const href = `/products/${product.line}/${product.slug}/`;
  const image = product.images[0];
  const hasPrice = !product.priceOnRequest && product.priceINR;
  return (
    <article className={styles.card}>
      <div className={styles.media}>
        {image ? (
          <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(min-width: 64em) 30vw, (min-width: 40em) 45vw, 90vw" className={styles.image} />
        ) : (
          <div className={styles.artWrap}><ProductArt kind={product.art} className={styles.art} /></div>
        )}
        {(product.pdOption || product.foodGrade) && (
          <div className={styles.badges}>
            {product.pdOption && <Badge tone="primary">PD option</Badge>}
            {product.foodGrade && <Badge tone="success">Food grade</Badge>}
          </div>
        )}
      </div>
      <div className={styles.body}>
        <p className={styles.meta}>
          {product.specs.capacity && <span className={styles.capacity}>{product.specs.capacity}</span>}
          <span className={hasPrice ? styles.price : styles.onRequest}>
            {hasPrice ? <>{formatINR(product.priceINR!)}<span className={styles.unit}> / {product.priceUnit ?? "piece"}</span></> : "Price on request"}
          </span>
        </p>
        <Title className={styles.title}>
          <Link href={href} className={styles.link}>{product.name}</Link>
        </Title>
        <p className={styles.text}>{product.shortDescription}</p>
        <span className={styles.arrow} aria-hidden="true">
          <svg viewBox="0 0 20 20" width="18" height="18"><path d="M4 10h12m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
      </div>
    </article>
  );
}
