"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cx } from "@/lib/utils";
import type { Milestone } from "@/types";
import styles from "./MilestoneBars.module.css";

/**
 * Minimalist timeline: rising orange bars over black-and-white photos, years
 * on one axis, the story below. Bars grow left to right like the company did.
 * Hover, focus or tap a year to bring it forward. Scrolls sideways when the
 * row is wider than the screen.
 */
export function MilestoneBars({
  milestones,
  label = "Timeline",
  pinned = false,
  heading,
  footer,
  tall = false,
  tone = "light",
}: {
  milestones: Milestone[];
  label?: string;
  /** Home page: the section holds one screen and vertical scroll moves the row sideways. */
  pinned?: boolean;
  heading?: ReactNode;
  footer?: ReactNode;
  /** Keep square photos and tall bars while pinned (home). */
  tall?: boolean;
  /** "dark" for ink backgrounds (home legacy band). */
  tone?: "light" | "dark";
}) {
  const n = milestones.length;
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState(false);
  const [edge, setEdge] = useState({ start: true, end: false });
  const trackRef = useRef<HTMLOListElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const [pinOn, setPinOn] = useState(false);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(el);
    const onScroll = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { io.disconnect(); el.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  // Pinned scroll: only on wide screens with motion allowed; otherwise a normal sideways row.
  useEffect(() => {
    if (!pinned) return;
    const mq = window.matchMedia("(min-width: 64em) and (prefers-reduced-motion: no-preference)");
    const pin = pinRef.current;
    const el = trackRef.current;
    if (!pin || !el) return;
    let dist = 0;
    let raf = 0;
    const measure = () => {
      const on = mq.matches;
      setPinOn(on);
      if (!on) { pin.style.removeProperty("height"); return; }
      dist = Math.max(0, el.scrollWidth - el.clientWidth);
      pin.style.height = `calc(100svh + ${dist}px)`;
      update();
    };
    const update = () => {
      if (!mq.matches || dist === 0) return;
      const p = Math.min(1, Math.max(0, -pin.getBoundingClientRect().top / dist));
      el.scrollLeft = p * dist;
      setActive(Math.round(p * (n - 1)));
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    mq.addEventListener("change", measure);
    return () => { ro.disconnect(); window.removeEventListener("scroll", onScroll); mq.removeEventListener("change", measure); cancelAnimationFrame(raf); pin.style.removeProperty("height"); };
  }, [pinned, n]);

  const step = (dir: 1 | -1) => {
    if (pinOn && pinRef.current && trackRef.current) {
      // Pinned: move the page, which moves the row.
      const el = trackRef.current;
      const dist = el.scrollWidth - el.clientWidth;
      const per = dist / Math.max(1, n - 1);
      window.scrollBy({ top: dir * per * 2, behavior: "smooth" });
      return;
    }
    const el = trackRef.current;
    const col = el?.querySelector("li");
    if (el && col) el.scrollBy({ left: dir * col.getBoundingClientRect().width * 2, behavior: "smooth" });
  };

  // Bars step up from a quarter to full height across the row.
  const level = (i: number) => (n > 1 ? Math.round(7 + (i / (n - 1)) * 9) : 16);

  return (
    <div ref={pinRef} className={cx(styles.pin, tone === "dark" && styles.dark)} data-pin={pinOn ? "" : undefined} data-tall={tall ? "" : undefined}>
    <div className={styles.wrap} data-seen={seen ? "" : undefined}>
      {heading}
      <div className={styles.bar}>
        <p className={styles.label}>{label}</p>
        <p className={styles.range}>{milestones[0]?.year} <span aria-hidden="true" /> {milestones[n - 1]?.year}</p>
        <div className={styles.nav}>
          <button type="button" className={styles.navBtn} onClick={() => step(-1)} disabled={edge.start} aria-label="Earlier milestones"><ArrowLeft size={18} strokeWidth={2} aria-hidden="true" /></button>
          <button type="button" className={styles.navBtn} onClick={() => step(1)} disabled={edge.end} aria-label="Later milestones"><ArrowRight size={18} strokeWidth={2} aria-hidden="true" /></button>
        </div>
      </div>

      <ol ref={trackRef} className={styles.track} role="list" aria-label={label}>
        {milestones.map((m, i) => (
          <li
            key={`${m.year}-${m.title}`}
            className={cx(styles.col, i === active && styles.on)}
            data-level={level(i)}
            data-i={Math.min(i, 11)}
            tabIndex={0}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
          >
            <div className={styles.barArea} aria-hidden="true">
              <span className={styles.block}>
                <span className={styles.blockTitle}>{m.title}</span>
              </span>
            </div>
            <figure className={styles.photo}>
              {m.image && <Image src={m.image.src} alt={m.image.alt} fill sizes="14rem" className={styles.img} />}
            </figure>
            <p className={styles.year}><span>{m.year}</span></p>
            <div className={styles.text}>
              <h3 className={styles.title}>{m.title}</h3>
              <p className={styles.desc}>{m.description}</p>
            </div>
          </li>
        ))}
      </ol>
      {pinned && <span className={styles.progress} aria-hidden="true"><span data-w={Math.round((active / Math.max(1, n - 1)) * 20)} /></span>}
      {footer}
    </div>
    </div>
  );
}
