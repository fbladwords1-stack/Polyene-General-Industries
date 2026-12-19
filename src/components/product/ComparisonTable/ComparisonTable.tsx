import Link from "next/link";
import { formatINR } from "@/lib/utils";
import type { Product } from "@/types";
import styles from "./ComparisonTable.module.css";

/** Key specs side by side for a product line. */
export function ComparisonTable({ products, caption }: { products: Product[]; caption: string }) {
  const cols = [
    { key: "capacity", label: "Capacity", get: (p: Product) => p.specs.capacity },
    { key: "material", label: "Material", get: (p: Product) => p.specs.material },
    { key: "weight", label: "Weight", get: (p: Product) => p.specs.weight },
    { key: "pd", label: "PD option", get: (p: Product) => (p.pdOption ? "Yes" : undefined) },
    { key: "moq", label: "MOQ", get: (p: Product) => p.moq },
    {
      key: "price",
      label: "Price",
      get: (p: Product) =>
        !p.priceOnRequest && p.priceINR ? `${formatINR(p.priceINR)} / ${p.priceUnit ?? "piece"}` : "On request",
    },
  ].filter((c) => products.some((p) => c.get(p)));

  return (
    <div className={styles.scroller} role="region" aria-label={caption} tabIndex={0}>
      <table className={styles.table}>
        <caption className="visually-hidden">{caption}</caption>
        <thead>
          <tr>
            <th scope="col">Product</th>
            {cols.map((c) => <th scope="col" key={c.key}>{c.label}</th>)}
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.slug}>
              <th scope="row">
                <Link href={`/products/${p.line}/${p.slug}/`}>{p.name}</Link>
              </th>
              {cols.map((c) => <td key={c.key}>{c.get(p) ?? "-"}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
