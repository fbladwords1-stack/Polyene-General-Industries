"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { animate, stagger } from "animejs";
import { ArrowRight, ChevronDown } from "lucide-react";
import type { ImageAsset } from "@/types";
import { cx } from "@/lib/utils";
import headerStyles from "@/components/layout/Header/Header.module.css";
import styles from "./MegaMenu.module.css";

export interface MegaLink {
  label: string;
  href: string;
  description?: string;
  image?: ImageAsset;
}

export interface MegaMenuData {
  /** Short line shown above the link grid. */
  intro: string;
  feature: { title: string; text: string; href: string; cta: string; image?: ImageAsset };
  links: MegaLink[];
  allHref: string;
  allLabel: string;
}

interface MegaMenuProps {
  label: string;
  data: MegaMenuData;
  active?: boolean;
}

/**
 * Mega menu with photos. The name is a link to the section's main page; the menu opens
 * on hover with a mouse, or with the arrow button beside the name (touch and keyboard).
 * Keyboard: Enter/Space on the arrow toggles, Escape closes and returns focus to it, Tab
 * moves through links. The panel is a full-width band under the header; its
 * content lines up with the header's inner width.
 */
export function MegaMenu({ label, data, active }: MegaMenuProps) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  // Micro motion: on open, the links and the feature card rise in one after another.
  useEffect(() => {
    const panel = panelRef.current;
    if (!open || !panel || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const links = panel.querySelectorAll<HTMLElement>("li, [data-feature]");
    const a = animate(links, { opacity: [0, 1], y: [10, 0], duration: 420, delay: stagger(22), ease: "outQuart" });
    return () => { a.revert(); };
  }, [open]);
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  // Only one menu open at a time: opening one closes the others straight away.
  useEffect(() => {
    if (open) document.dispatchEvent(new CustomEvent("megamenu:open", { detail: id }));
    const onOther = (e: Event) => { if ((e as CustomEvent).detail !== id) { clear(); setOpen(false); } };
    document.addEventListener("megamenu:open", onOther);
    return () => document.removeEventListener("megamenu:open", onOther);
  }, [open, id]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const clear = () => { if (timer.current) clearTimeout(timer.current); };
  const hoverOpen = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clear();
    // Another menu already open: switch at once so the arrow and panel keep up with the pointer.
    const switching = rootRef.current?.closest("ul")?.querySelector('[aria-expanded="true"]');
    if (switching) setOpen(true);
    else timer.current = setTimeout(() => setOpen(true), 80);
  };
  const hoverClose = (e: React.PointerEvent) => { if (e.pointerType === "mouse") { clear(); timer.current = setTimeout(() => setOpen(false), 180); } };

  const { feature } = data;
  return (
    <div
      ref={rootRef}
      className={styles.root}
      onPointerEnter={hoverOpen}
      onPointerLeave={hoverClose}
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <span className={cx(headerStyles.navLink, styles.trigger, (active || open) && headerStyles.active)}>
        <Link href={data.allHref} className={styles.label} aria-current={pathname === data.allHref ? "page" : undefined} onClick={() => { clear(); setOpen(false); }}>
          {label}
        </Link>
        <button
          ref={buttonRef}
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls={id}
          aria-label={`${label} menu`}
          onClick={() => { clear(); setOpen((v) => !v); }}
        >
          <ChevronDown size={14} strokeWidth={2} aria-hidden="true" className={cx(styles.chev, open && styles.chevOpen)} />
        </button>
      </span>

      <div ref={panelRef} id={id} className={cx(styles.panel, open && styles.open)} inert={!open} aria-hidden={!open} onClick={(e) => { if ((e.target as Element).closest("a")) { clear(); setOpen(false); } }}>
        <div className={styles.inner}>
          <div className={styles.main}>
            <div className={styles.head}>
              <p className={styles.intro}>{data.intro}</p>
              <Link href={data.allHref} className={styles.all}>
                {data.allLabel} <ArrowRight size={15} strokeWidth={2.25} aria-hidden="true" className={styles.allArrow} />
              </Link>
            </div>
            <ul className={cx(styles.grid, data.links.length > 8 && styles.gridDense)} role="list">
              {data.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.link} aria-current={pathname === link.href.split("#")[0] ? "page" : undefined}>
                    <span className={styles.thumb}>
                      {link.image && <Image src={link.image.src} alt="" fill sizes="96px" className={styles.thumbImage} />}
                    </span>
                    <span className={styles.text}>
                      <span className={styles.name}>{link.label}</span>
                      {link.description && <span className={styles.desc}>{link.description}</span>}
                    </span>
                    <span className={styles.go} aria-hidden="true"><ArrowRight size={15} strokeWidth={2.25} /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <Link href={feature.href} className={styles.feature}>
            {feature.image && <Image src={feature.image.src} alt="" fill sizes="22rem" className={styles.featureImage} />}
            <span className={styles.featureShade} aria-hidden="true" />
            <span className={styles.featureBody}>
              <span className={styles.featureTitle}>{feature.title}</span>
              <span className={styles.featureText}>{feature.text}</span>
              <span className={styles.featureCta}>
                {feature.cta}
                <ArrowRight size={16} strokeWidth={2.25} aria-hidden="true" className={styles.featureArrow} />
              </span>
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
