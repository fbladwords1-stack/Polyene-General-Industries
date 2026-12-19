import Image from "next/image";
import type { ReactNode } from "react";
import type { Crumb } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/seo/schema";
import { Container } from "@/components/ui/Container";
import type { ImageAsset } from "@/types";
import styles from "./GlowHero.module.css";

interface GlowHeroProps {
  kicker: string;
  title: string;
  intro: string;
  crumbs: Crumb[];
  image: ImageAsset;
  actions?: ReactNode;
}

/**
 * Page hero on the 1/4 + 3/4 grid used by the stats band: label beside the H1
 * on top; below, intro and buttons in the narrow column beside one wide photo.
 */
export function GlowHero({ kicker, title, intro, crumbs, image, actions }: GlowHeroProps) {
  return (
    <section className={styles.hero}>
      <span className={styles.wash} aria-hidden="true" />
      <Container className={styles.inner}>
        {/* No visible trail here; the BreadcrumbList data stays for search. */}
        <JsonLd data={breadcrumbSchema([{ name: "Home", href: "/" }, ...crumbs])} />
        <div className={styles.row}>
          <p className={styles.label}>{kicker}</p>
          <h1 className={styles.title}>{title}</h1>
        </div>
        <div className={styles.row}>
          <div className={styles.side}>
            <p className={styles.intro}>{intro}</p>
            {actions && <div className={styles.actions}>{actions}</div>}
          </div>
          <div className={styles.photo}>
            <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 80em) 56rem, (min-width: 64em) 72vw, 100vw" className={styles.img} />
          </div>
        </div>
      </Container>
    </section>
  );
}
