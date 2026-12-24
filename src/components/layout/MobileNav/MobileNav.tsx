"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { NavItem } from "@/lib/constants";
import type { MegaMenuData } from "@/components/layout/MegaMenu";
import styles from "./MobileNav.module.css";

interface MobileNavProps {
  items: NavItem[];
  menus: Record<string, MegaMenuData>;
}

/** Our button arrow: square orange chip, arrow tilted up until hover/press. */
function Chip({ small = false }: { small?: boolean }) {
  return (
    <span className={small ? `${styles.chip} ${styles.chipSm}` : styles.chip} aria-hidden="true">
      <svg viewBox="0 0 16 16" width="14" height="14" fill="none">
        <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

/** Lines with photos (products, industries) show as a photo grid; the rest as compact rows. */
const CARD_GROUPS = new Set(["/products/", "/industries/"]);

export function MobileNav({ items, menus }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a, summary")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className={styles.root}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
      >
        <span className={styles.bars} data-open={open} aria-hidden="true">
          <span />
          <span />
        </span>
      </button>
      <div id="mobile-nav" ref={panelRef} className={styles.panel} hidden={!open} onClick={(e) => { if ((e.target as Element).closest("a")) setOpen(false); }}>
        <nav aria-label="Mobile">
          <ul className={styles.list} role="list">
            {items.map((item, idx) => {
              const menu = menus[item.href];
              const num = String(idx + 1).padStart(2, "0");
              const current = pathname?.startsWith(item.href) && item.href !== "/";
              if (!menu) {
                return (
                  <li key={item.href}>
                    <Link href={item.href} className={styles.top} aria-current={current ? "page" : undefined}>
                      <span className={styles.num} aria-hidden="true">{num}</span>
                      <span className={styles.topLabel}>{item.label}</span>
                      <Chip small />
                    </Link>
                  </li>
                );
              }
              const links = menu.links.filter((l) => l.href !== item.href);
              const cards = CARD_GROUPS.has(item.href);
              return (
                <li key={item.href}>
                  <details className={styles.group} open={current || undefined}>
                    <summary className={styles.top}>
                      <span className={styles.num} aria-hidden="true">{num}</span>
                      <span className={styles.topLabel}>{item.label}</span>
                      <span className={styles.count} aria-hidden="true">{links.length}</span>
                      <ChevronDown size={18} strokeWidth={2} aria-hidden="true" className={styles.chev} />
                    </summary>
                    <div className={styles.drop}>
                      <div className={styles.dropHead}>
                        <p className={styles.intro}>{menu.intro}</p>
                        <Link href={menu.allHref} className={styles.all}>
                          {menu.allLabel}
                          <Chip small />
                        </Link>
                      </div>
                      {cards ? (
                        <ul className={styles.cards} role="list">
                          {links.map((l) => (
                            <li key={l.href}>
                              <Link href={l.href} className={styles.card} aria-current={pathname === l.href.split("#")[0] ? "page" : undefined}>
                                <span className={styles.cardImg}>
                                  {l.image && <Image src={l.image.src} alt="" fill sizes="45vw" className={styles.img} />}
                                </span>
                                <span className={styles.cardName}>{l.label}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <ul className={styles.rows} role="list">
                          {links.map((l) => (
                            <li key={l.href}>
                              <Link href={l.href} className={styles.row} aria-current={pathname === l.href.split("#")[0] ? "page" : undefined}>
                                <span className={styles.rowImg}>
                                  {l.image && <Image src={l.image.src} alt="" fill sizes="48px" className={styles.img} />}
                                </span>
                                <span className={styles.rowText}>
                                  <span className={styles.rowName}>{l.label}</span>
                                  {l.description && <span className={styles.rowDesc}>{l.description}</span>}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </details>
                </li>
              );
            })}
          </ul>
          <Link href="/request-a-quote/" className={styles.cta}>
            Request a Quote
            <Chip />
          </Link>
        </nav>
      </div>
    </div>
  );
}
