"use client";

import { useState } from "react";
import type { Download } from "@/types";
import { Select } from "@/components/ui/Select";
import styles from "./DownloadList.module.css";

interface DownloadListProps {
  downloads: Download[];
  lines: { slug: string; name: string }[];
  filterable?: boolean;
}

/** PDF list from the CMS, filterable by product line. */
export function DownloadList({ downloads, lines, filterable = false }: DownloadListProps) {
  const [line, setLine] = useState("");
  const names = Object.fromEntries(lines.map((l) => [l.slug, l.name]));
  const shown = downloads.filter((d) => !line || d.productLine === line);
  const usedLines = lines.filter((l) => downloads.some((d) => d.productLine === l.slug));

  return (
    <div className={styles.wrap}>
      {filterable && usedLines.length > 1 && (
        <div className={styles.filter}>
          <Select label="Product line" value={line} onChange={setLine} placeholder="All product lines" options={usedLines.map((l) => ({ value: l.slug, label: l.name }))} />
        </div>
      )}
      <ul className={styles.list} role="list">
        {shown.map((d) => (
          <li key={d.title} className={styles.row}>
            <span className={styles.icon} aria-hidden="true">PDF</span>
            <span className={styles.text}>
              <span className={styles.title}>{d.title}</span>
              {d.productLine && <span className={styles.meta}>{names[d.productLine] ?? d.productLine}</span>}
            </span>
            {d.file ? (
              <a href={d.file} className={styles.link} download>
                Download<span className="visually-hidden"> {d.title} (PDF)</span>
              </a>
            ) : (
              <span className={styles.soon}>Coming soon</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
