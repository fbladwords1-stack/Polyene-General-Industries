"use client";

import { useMemo, useState } from "react";
import { ProductGrid } from "@/components/product/ProductGrid";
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
          <label className={styles.field}>
            <span>Capacity</span>
            <select value={capacity} onChange={(e) => setCapacity(e.target.value)}>
              <option value="">All capacities</option>
              {capacityOptions.map((o) => (
                <option key={o.id} value={o.id}>{o.label}</option>
              ))}
            </select>
          </label>
        )}
        {industryOptions.length > 1 && (
          <label className={styles.field}>
            <span>Industry</span>
            <select value={industry} onChange={(e) => setIndustry(e.target.value)}>
              <option value="">All industries</option>
              {industryOptions.map((o) => (
                <option key={o.id} value={o.id}>{o.label}</option>
              ))}
            </select>
          </label>
        )}
        {hasFood && (
          <label className={styles.check}>
            <input type="checkbox" checked={foodGrade} onChange={(e) => setFoodGrade(e.target.checked)} />
            Food grade
          </label>
        )}
        {hasPd && (
          <label className={styles.check}>
            <input type="checkbox" checked={pd} onChange={(e) => setPd(e.target.checked)} />
            Poly Dispenser option
          </label>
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
