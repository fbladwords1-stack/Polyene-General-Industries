"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { CalendarDays, Check, Factory, Layers } from "lucide-react";
import type { ImageAsset } from "@/types";
import styles from "./About.module.css";

const ICONS = [CalendarDays, Factory, Layers];
const EVERY = 6000;

/**
 * Fact cells over a photo: the cells take turns (one is dark, the others faded) and the photo
 * crossfades to the matching shot. Hover or focus shows a cell and pauses; a click keeps it
 * there (stops the rotation). It only rotates while on screen, and not at all with reduced motion.
 */
export function JourneyFacts({ facts, points }: { facts: { title: string; text: string; image: ImageAsset }[]; points: string[] }) {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);
  const [round, setRound] = useState(0); // restarts the progress line each time a card takes over
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (held || hover || !visible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => { setActive((a) => (a + 1) % facts.length); setRound((r) => r + 1); }, EVERY);
    return () => window.clearTimeout(t);
  }, [held, hover, visible, active, round, facts.length]);

  const running = !held && !hover && visible;

  return (
    <div ref={rootRef} data-run={running ? "" : undefined}>
      <ul className={styles.factRow} role="list" onMouseLeave={() => setHover(false)}>
        {facts.map((f, i) => {
          const Icon = ICONS[i % ICONS.length];
          return (
            <li key={f.title} className={`${styles.factCell} ${styles.fx}`} data-fx={i} data-on={i === active ? "" : undefined}>
              <button
                type="button"
                className={styles.factBtn}
                aria-pressed={i === active}
                onMouseEnter={() => { setHover(true); setActive(i); }}
                onFocus={() => { setHover(true); setActive(i); }}
                onBlur={() => setHover(false)}
                onClick={() => { setActive(i); setHeld(true); }}
              >
                <span className={styles.factIcon}><Icon size={22} strokeWidth={1.5} aria-hidden="true" /></span>
                <span className={styles.factTitle}>{f.title}</span>
                <span className={styles.factText}>{f.text}</span>
              </button>
              {/* Thin progress line: fills slowly while this card is showing, then the next card takes over. */}
              <span className={styles.factBar} aria-hidden="true">
                {i === active && <span key={round} className={styles.factBarFill} />}
              </span>
            </li>
          );
        })}
      </ul>
      <figure className={styles.journeyPhoto} data-zoom="">
        {facts.map((f, i) => (
          <div key={f.image.src} className={`${styles.shot} ${i === active ? styles.shotOn : ""}`} aria-hidden={i === active ? undefined : true}>
            <Image src={f.image.src} alt={f.image.alt} fill sizes="(min-width: 90rem) 90rem, 100vw" className={styles.img} />
          </div>
        ))}
        {/* Pactum ticker: the checks drift upward in an endless loop (a second copy fills the gap). */}
        <div className={styles.ticker}>
          {[0, 1].map((copy) => (
            <ul key={copy} className={styles.pills} role="list" aria-hidden={copy === 1 ? true : undefined}>
              {points.map((p) => (
                <li key={p} className={styles.pill}><span className={styles.pillTick}><Check size={12} strokeWidth={3} aria-hidden="true" /></span>{p}</li>
              ))}
            </ul>
          ))}
        </div>
      </figure>
    </div>
  );
}
