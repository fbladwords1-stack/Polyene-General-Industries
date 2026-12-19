import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ImageAsset } from "@/types";
import styles from "./Hero.module.css";

/** Full-screen background video (photo as poster and LCP, shown alone with reduced motion) with one statement. The photo and H1 paint on first load (LCP). */
export function HeroSlider({ image, video, heading, eyebrow, text, cta, href, secondary }: {
  image: ImageAsset; video?: string; heading: string; eyebrow: string; text: string; cta: string; href: string;
  secondary?: { label: string; href: string };
}) {
  return (
    <div className={styles.slider}>
      <div className={`${styles.slide} ${styles.slideOn}`}>
        <Image src={image.src} alt={image.alt} fill priority fetchPriority="high" sizes="100vw" className={styles.slideImg} />
        {video && (
          <video className={styles.video} autoPlay muted loop playsInline preload="auto" poster={image.src} aria-hidden="true">
            <source src={video} type="video/mp4" />
          </video>
        )}
      </div>
      <div className={styles.shade} aria-hidden="true" />
      <div className={styles.content}>
        <div className={styles.message}>
          <h1 id="hero-title" className={styles.statement}>{heading}</h1>
          <p className={styles.lead}>{text}</p>
          <div className={styles.actions}>
            <Link href={href} className={styles.more}>
              {cta}
              <span className={styles.moreArrow} aria-hidden="true"><ArrowRight size={18} /></span>
            </Link>
            {secondary && <Link href={secondary.href} className={styles.ghost}>{secondary.label}</Link>}
          </div>
        </div>
      </div>
    </div>
  );
}
