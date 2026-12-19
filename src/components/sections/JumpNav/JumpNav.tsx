"use client";

import { useEffect, useState } from "react";
import { cx } from "@/lib/utils";
import styles from "./JumpNav.module.css";

/** Sticky row of links to the sections of a long page; highlights the section in view. */
export function JumpNav({ items, label }: { items: { id: string; label: string }[]; label: string }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => Boolean(e));
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (vis) setActive(vis.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [items]);
  return (
    <nav className={styles.nav} aria-label={label}>
      <ul className={styles.list} role="list">
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`} className={cx(styles.link, active === i.id && styles.on)} aria-current={active === i.id ? "location" : undefined}>{i.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
