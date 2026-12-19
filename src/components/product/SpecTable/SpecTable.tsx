import type { ProductSpecs, SpecRow } from "@/types";
import styles from "./SpecTable.module.css";

const labels: Array<[keyof Omit<ProductSpecs, "extra">, string]> = [
  ["capacity", "Capacity"],
  ["material", "Material"],
  ["colour", "Colour"],
  ["closureType", "Closure type"],
  ["weight", "Weight"],
  ["dimensions", "Dimensions"],
];

/** Shows only the fields that have data. */
export function SpecTable({ specs, productCode }: { specs: ProductSpecs; productCode?: string }) {
  const rows: SpecRow[] = [
    ...(productCode ? [{ label: "Product code", value: productCode }] : []),
    ...labels.filter(([key]) => specs[key]).map(([key, label]) => ({ label, value: specs[key] as string })),
    ...(specs.extra ?? []),
  ];
  if (!rows.length) {
    return <p className={styles.empty}>Specifications on request. Ask our team for details.</p>;
  }
  return (
    <table className={styles.table}>
      <caption className="visually-hidden">Specifications</caption>
      <tbody>
        {rows.map((row) => (
          <tr key={row.label}>
            <th scope="row">{row.label}</th>
            <td>{row.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
