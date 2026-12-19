"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MegaMenu, type MegaMenuData } from "@/components/layout/MegaMenu";
import type { NavItem } from "@/lib/constants";
import { cx } from "@/lib/utils";
import styles from "./Header.module.css";

/** Desktop navigation. Items with menu data open an image mega menu. */
export function MainNav({ items, menus }: { items: NavItem[]; menus: Record<string, MegaMenuData> }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className={styles.nav}>
      <ul className={styles.navList} role="list">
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
