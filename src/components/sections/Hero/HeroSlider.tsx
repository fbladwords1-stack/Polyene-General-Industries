import Image from "next/image";
import { Button } from "@/components/ui/Button";
import type { ImageAsset } from "@/types";
import styles from "./Hero.module.css";

/** Full-screen background video (photo as poster and LCP, shown alone with reduced motion) with one statement. The photo and H1 paint on first load (LCP). */
export function HeroSlider({ image, video, heading, eyebrow, text, cta, href }: {
  image: ImageAsset; video?: string; heading: string; eyebrow: string; text: string; cta: string; href: string;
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
      {/* Same text block as the About banner: large title, then a ruled row with the label,
          a thin vertical line, and the intro with the buttons. */}
      <div className={styles.content}>
        <h1 id="hero-title" className={styles.statement}>{heading}</h1>
        <div className={styles.row}>
          <p className={styles.kicker}>{eyebrow}</p>
          <div className={styles.rowBody}>
            <p className={styles.lead}>{text}</p>
            <div className={styles.actions}>
              <Button href={href} variant="ghost" arrow>{cta}</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
