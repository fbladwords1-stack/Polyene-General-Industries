"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Hero.module.css";

/** Seconds before a clip ends when the next one starts fading in over it. */
const FADE = 1;

/**
 * Hero background clips, played one after another in a loop with a soft crossfade.
 * Only the first clip loads with the page; each next one loads while the clip before it plays.
 * If the next clip is not ready, the current one plays again instead of going blank.
 */
export function HeroVideos({ videos, poster }: { videos: string[]; poster: string }) {
  const refs = useRef<(HTMLVideoElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [started, setStarted] = useState(false);
  const next = (active + 1) % videos.length;

  useEffect(() => {
    const current = refs.current[active];
    const upcoming = refs.current[next];
    if (!current || !upcoming || current === upcoming) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { current.pause(); return; }
    let busy = false;
    let live = true;

    const advance = () => {
      if (busy || upcoming.readyState < 3) return;
      busy = true;
      upcoming.currentTime = 0;
      upcoming.muted = true;
      upcoming.play().then(() => { if (live) setActive(next); }, () => { busy = false; });
    };
    const onTime = () => {
      setStarted(true);
      if (current.duration - current.currentTime <= FADE) advance();
    };
    const onEnded = () => { if (!busy) { current.currentTime = 0; current.play().catch(() => {}); } };

    current.addEventListener("timeupdate", onTime);
    current.addEventListener("ended", onEnded);
    if (current.ended) onEnded(); // finished before this code loaded
    return () => {
      live = false;
      current.removeEventListener("timeupdate", onTime);
      current.removeEventListener("ended", onEnded);
    };
  }, [active, next]);

  return videos.map((src, i) => (
    <video
      key={src}
      ref={(el) => { refs.current[i] = el; }}
      className={`${styles.video} ${i === active ? styles.videoOn : ""}`}
      src={src}
      poster={i === 0 ? poster : undefined}
      autoPlay={i === 0}
      loop={videos.length === 1}
      preload={i === 0 || i === active || (started && i === next) ? "auto" : "none"}
      muted
      playsInline
      aria-hidden="true"
      tabIndex={-1}
    />
  ));
}
