import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ProductArt } from "@/components/product/ProductArt";
import { formatINR } from "@/lib/utils";
import type { Product } from "@/types";
import styles from "./ProductCard.module.css";

/** Product card: photo with capacity tag and the arrow sitting in a notch cut from its corner, then code, name, one line and price. */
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
        {product.specs.capacity && <span className={styles.capacity}>{product.specs.capacity}</span>}
        {(product.pdOption || product.foodGrade) && (
          <span className={styles.flags}>
            {product.pdOption && <span className={styles.flag}>PD option</span>}
            {product.foodGrade && <span className={styles.flag}>Food grade</span>}
          </span>
        )}
        <span className={styles.notch} aria-hidden="true"><span className={styles.arrow} aria-hidden="true"><span className="arrow-swap" aria-hidden="true"><ArrowUpRight size={18} strokeWidth={2} /><ArrowUpRight size={18} strokeWidth={2} /></span></span></span>
      </div>
      <div className={styles.body}>
        {product.productCode && <p className={styles.code}>{product.productCode}</p>}
        <Title className={styles.title}>
          <Link href={href} className={styles.link}>{product.name}</Link>
        </Title>
        <p className={styles.text}>{product.shortDescription}</p>
      </div>
      <div className={styles.foot}>
        <p className={styles.priceWrap}>
          {hasPrice ? (
            <><span className={styles.price}>{formatINR(product.priceINR!)}</span><span className={styles.unit}> / {product.priceUnit ?? "piece"}</span></>
          ) : (
            <span className={styles.onRequest}>Price on request</span>
          )}
        </p>
        <span className={styles.view} aria-hidden="true">View details</span>
      </div>
    </article>
  );
}
