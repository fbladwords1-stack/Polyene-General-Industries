"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { MegaMenu, type MegaMenuData } from "@/components/layout/MegaMenu";
import type { NavItem } from "@/lib/constants";
import { cx } from "@/lib/utils";
import styles from "./Header.module.css";

/** Desktop navigation. Items with menu data open an image mega menu. */
export function MainNav({ items, menus }: { items: NavItem[]; menus: Record<string, MegaMenuData> }) {
  const pathname = usePathname();
  const listRef = useRef<HTMLUListElement>(null);

  // Points the mega menu arrow at the hovered item (or the open menu's trigger) via --notch-x on the header.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const header = list.closest("header");
    const place = (el: HTMLElement | null) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      header?.style.setProperty("--notch-x", `${r.left + r.width / 2}px`);
    };
    const openTrigger = () => list.querySelector<HTMLElement>('[aria-expanded="true"]')?.closest<HTMLElement>(`.${styles.navLink}`) ?? null;
    const onOver = (e: PointerEvent) => {
      const link = (e.target as HTMLElement).closest<HTMLElement>(`.${styles.navLink}`);
      if (link && list.contains(link)) place(link);
    };
    const onLeave = () => place(openTrigger());
    const mo = new MutationObserver(() => { const t = openTrigger(); if (t) place(t); else if (!list.matches(":hover")) place(null); });
    mo.observe(list, { subtree: true, attributes: true, attributeFilter: ["aria-expanded"] });
    list.addEventListener("pointerover", onOver);
    list.addEventListener("pointerleave", onLeave);
    list.addEventListener("focusin", onOver as unknown as EventListener);
    return () => { mo.disconnect(); list.removeEventListener("pointerover", onOver); list.removeEventListener("pointerleave", onLeave); list.removeEventListener("focusin", onOver as unknown as EventListener); };
  }, []);

  return (
    <nav aria-label="Main" className={styles.nav}>
      <ul ref={listRef} className={styles.navList} role="list">
        {items.map((item) => {
          const active = pathname.startsWith(item.href);
          const menu = menus[item.href];
          if (menu) {
            return (
              <li key={item.href}>
                <MegaMenu label={item.label} data={menu} active={active} />
              </li>
            );
          }
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cx(styles.navLink, active && styles.active)}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
