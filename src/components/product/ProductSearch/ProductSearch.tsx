"use client";

import Link from "next/link";
import { useId, useState } from "react";
import styles from "./ProductSearch.module.css";

interface Item {
  label: string;
  href: string;
}

/** Small client-side product search, used on the 404 page. */
export function ProductSearch({ items }: { items: Item[] }) {
  const [query, setQuery] = useState("");
  const id = useId();
  const q = query.trim().toLowerCase();
  const results = q ? items.filter((i) => i.label.toLowerCase().includes(q)).slice(0, 8) : [];
  return (
    <div className={styles.search} role="search">
      <label htmlFor={id} className={styles.label}>Search products</label>
      <input
        id={id}
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="e.g. 20 L, barrel, sharps"
        className={styles.input}
        autoComplete="off"
      />
      {q && (
        <ul className={styles.results} role="list" aria-live="polite">
          {results.length ? (
            results.map((r) => <li key={r.href}><Link href={r.href}>{r.label}</Link></li>)
          ) : (
            <li className={styles.empty}>No products match &ldquo;{query}&rdquo;.</li>
          )}
        </ul>
      )}
    </div>
  );
}
