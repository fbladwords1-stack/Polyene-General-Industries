"use client";

import { useMemo, useState } from "react";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Select } from "@/components/ui/Select";
import type { Product } from "@/types";
import styles from "./ProductFilters.module.css";

export interface FilterOption {
  id: string;
  label: string;
}

interface ProductFiltersProps {
  products: (Product & { capacityBand?: string })[];
  capacityOptions: FilterOption[];
  industryOptions: FilterOption[];
}

/** Client-side filters for a product line: capacity, industry, food grade, PD option. */
export function ProductFilters({ products, capacityOptions, industryOptions }: ProductFiltersProps) {
  const [capacity, setCapacity] = useState("");
  const [industry, setIndustry] = useState("");
  const [foodGrade, setFoodGrade] = useState(false);
  const [pd, setPd] = useState(false);

  const filtered = useMemo(
    () =>
      products.filter(
        (p) =>
          (!capacity || p.capacityBand === capacity) &&
          (!industry || p.industries.includes(industry)) &&
          (!foodGrade || p.foodGrade) &&
          (!pd || p.pdOption),
      ),
    [products, capacity, industry, foodGrade, pd],
  );

  const hasPd = products.some((p) => p.pdOption);
  const hasFood = products.some((p) => p.foodGrade);
  const active = capacity || industry || foodGrade || pd;

  return (
    <div className={styles.wrap}>
      <form className={styles.bar} aria-label="Filter products" onSubmit={(e) => e.preventDefault()}>
        {capacityOptions.length > 1 && (
          <Select label="Capacity" value={capacity} onChange={setCapacity} placeholder="All capacities" options={capacityOptions.map((o) => ({ value: o.id, label: o.label }))} />
        )}
        {industryOptions.length > 1 && (
          <Select label="Industry" value={industry} onChange={setIndustry} placeholder="All industries" options={industryOptions.map((o) => ({ value: o.id, label: o.label }))} />
        )}
        {hasFood && (
          <button type="button" className={styles.toggle} aria-pressed={foodGrade} onClick={() => setFoodGrade((v) => !v)}>
            <span className={styles.box} aria-hidden="true" />Food grade
          </button>
        )}
        {hasPd && (
          <button type="button" className={styles.toggle} aria-pressed={pd} onClick={() => setPd((v) => !v)}>
            <span className={styles.box} aria-hidden="true" />Poly Dispenser option
          </button>
        )}
        {active && (
          <button
            type="button"
            className={styles.reset}
            onClick={() => { setCapacity(""); setIndustry(""); setFoodGrade(false); setPd(false); }}
          >
            Clear filters
          </button>
        )}
        <p className={styles.count} role="status" aria-live="polite">
          {filtered.length} of {products.length} products
        </p>
      </form>
      <ProductGrid products={filtered} headingLevel={3} />
    </div>
  );
}
