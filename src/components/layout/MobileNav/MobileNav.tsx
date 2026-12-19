"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import type { NavItem } from "@/lib/constants";
import styles from "./MobileNav.module.css";

interface SubLink {
  label: string;
  href: string;
}

interface MobileNavProps {
  items: NavItem[];
  groups: Record<string, SubLink[]>;
}

export function MobileNav({ items, groups }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();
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
      <div id="mobile-nav" ref={panelRef} className={styles.panel} hidden={!open}>
        <nav aria-label="Mobile">
          <ul className={styles.list} role="list">
            {items.map((item) => {
              const sub = groups[item.href];
              if (!sub) {
                return (
                  <li key={item.href}>
                    <Link href={item.href} className={styles.top}>{item.label}<ArrowRight size={18} strokeWidth={2} aria-hidden="true" className={styles.topIcon} /></Link>
                  </li>
                );
              }
              return (
                <li key={item.href}>
                  <details className={styles.group}>
                    <summary className={styles.top}>{item.label}<ChevronDown size={18} strokeWidth={2} aria-hidden="true" className={styles.chev} /></summary>
                    <ul className={styles.sub} role="list">
                      <li><Link href={item.href} className={styles.subLink}><span>All {item.label.toLowerCase()}</span><ArrowRight size={15} strokeWidth={2.25} aria-hidden="true" className={styles.subGo} /></Link></li>
                      {sub.filter((s) => s.href !== item.href).map((s) => (
                        <li key={s.href}><Link href={s.href} className={styles.subLink}><span>{s.label}</span><ArrowRight size={15} strokeWidth={2.25} aria-hidden="true" className={styles.subGo} /></Link></li>
                      ))}
                    </ul>
                  </details>
                </li>
              );
            })}
          </ul>
          <Link href="/request-a-quote/" className={styles.cta}>Request a Quote<ArrowRight size={18} strokeWidth={2.25} aria-hidden="true" /></Link>
        </nav>
      </div>
    </div>
  );
}
