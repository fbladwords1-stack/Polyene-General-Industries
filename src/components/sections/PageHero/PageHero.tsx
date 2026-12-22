import Image from "next/image";
import type { ReactNode } from "react";
import type { ImageAsset } from "@/types";
import type { Crumb } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/seo/schema";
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
  /** Kept for older call sites: every photo banner now sits under the floating header. */
  underNav?: boolean;
}

/**
 * Inner page header (Pactum layout). With a photo: an edge-to-edge image with the
 * breadcrumb at the top, a very large H1 near the foot, then a ruled row with the
 * label on the left and the intro beside it. Without a photo (legal pages) the same
 * layout sits on the page colour. The H1 is visible on first paint.
 */
export function PageHero({ kicker, title, intro, crumbs, aside, image: imageProp, children }: PageHeroProps) {
  const image = imageProp ?? pageImages[crumbs[crumbs.length - 1]?.href ?? ""];
  const withImage = Boolean(image);
  return (
    <section className={cx(styles.hero, withImage && styles.withImage, withImage && styles.underNav)} data-under-nav={withImage ? "" : undefined}>
      {image && (
        <>
          <div className={styles.media}>
            <Image src={image.src} alt="" fill priority sizes="100vw" className={styles.image} />
          </div>
          <div className={styles.shade} aria-hidden="true" />
        </>
      )}
      <Container className={styles.inner}>
        {/* No visible trail on banners; the BreadcrumbList data stays for search. */}
        <JsonLd data={breadcrumbSchema([{ name: "Home", href: "/" }, ...crumbs])} />
        <div className={styles.foot}>
          <h1 className={cx(styles.title, title.length > 34 && styles.titleLong)}>{title}</h1>
          <div className={styles.row}>
            <p className={styles.kicker}>{kicker}</p>
            {(intro || children) && (
              <div className={styles.side}>
                {intro && <p className={styles.intro}>{intro}</p>}
                {children && <div className={styles.extra}>{children}</div>}
              </div>
            )}
          </div>
        </div>
        {aside && <div className={styles.aside}>{aside}</div>}
      </Container>
    </section>
  );
}
