import Image from "next/image";
import type { ReactNode } from "react";
import type { ImageAsset } from "@/types";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { pageImages } from "@/content/images";
import { cx } from "@/lib/utils";
import styles from "./PageHero.module.css";

interface PageHeroProps {
  kicker: string;
  title: string;
  intro?: string;
  crumbs: Crumb[];
  aside?: ReactNode;
  image?: ImageAsset;
  children?: ReactNode;
}

/**
 * Inner page header. With a photo it is an inset image panel (same gutter and
 * corners as the home hero) carrying the breadcrumb, label, H1 and intro, so
 * every page opens with one clear focal point. Without a photo (legal pages)
 * it falls back to a plain text header. The H1 is visible on first paint.
 */
export function PageHero({ kicker, title, intro, crumbs, aside, image: imageProp, children }: PageHeroProps) {
  const image = imageProp ?? pageImages[crumbs[crumbs.length - 1]?.href ?? ""];
  const withImage = Boolean(image);
  return (
    <section className={cx(styles.hero, withImage && styles.withImage)}>
      {image && (
        <>
          <div className={styles.media}>
            <Image src={image.src} alt="" fill priority sizes="100vw" className={styles.image} />
          </div>
          <div className={styles.shade} aria-hidden="true" />
        </>
      )}
      <Container className={styles.inner}>
        <Breadcrumbs items={crumbs} tone={withImage ? "light" : "dark"} />
        <div className={styles.grid}>
          <div className={styles.text}>
            <p className={styles.kicker}>
              <span aria-hidden="true">// </span>{kicker}<span aria-hidden="true"> //</span>
            </p>
            <h1 className={styles.title}>{title}</h1>
          </div>
          {(intro || children) && (
            <div className={styles.side}>
              {intro && <p className={styles.intro}>{intro}</p>}
              {children && <div className={styles.extra}>{children}</div>}
            </div>
          )}
        </div>
        {aside && <div className={styles.aside}>{aside}</div>}
      </Container>
    </section>
  );
}
