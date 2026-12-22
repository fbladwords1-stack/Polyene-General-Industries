import { ProductCard } from "@/components/product/ProductCard";
import type { Product } from "@/types";
import styles from "./ProductGrid.module.css";

export function ProductGrid({ products, headingLevel = 3 }: { products: Product[]; headingLevel?: 2 | 3 }) {
  if (!products.length) return <p className={styles.empty}>No products match these filters.</p>;
  return (
    <ul className={styles.grid} role="list" data-stagger="">
      {products.map((p) => (
        <li key={`${p.line}/${p.slug}`}>
          <ProductCard product={p} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  );
}
