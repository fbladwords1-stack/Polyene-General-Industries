"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import styles from "./VideoEmbed.module.css";

/**
 * YouTube video that loads only when played: a poster frame and play button
 * first, then the privacy-enhanced (no-cookie) player.
 */
export function VideoEmbed({ id, title }: { id: string; title: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className={styles.frame}>
      {on ? (
        <iframe
          className={styles.iframe}
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" className={styles.poster} onClick={() => setOn(true)} aria-label={`Play video: ${title}`}>
          <Image src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" fill sizes="(min-width: 64em) 60rem, 100vw" className={styles.img} />
          <span className={styles.play} aria-hidden="true"><Play size={26} strokeWidth={2} fill="currentColor" /></span>
        </button>
      )}
    </div>
  );
}
