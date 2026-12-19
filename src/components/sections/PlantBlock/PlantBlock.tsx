import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import type { ImageAsset } from "@/types";
import styles from "./PlantBlock.module.css";

interface Feature { icon: LucideIcon; title: string; text: string }

/** Text with a stack of offset photo cards beside it, then a row of small icon cards. */
export function PlantBlock({ label, title, text, cta, images, features }: {
  label: string; title: string; text: string; cta: { label: string; href: string };
  images: [ImageAsset, ImageAsset, ImageAsset]; features: Feature[];
}) {
  return (
    <section className={styles.section}>
      <Container className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.copy}>
            <p className={styles.label}>{label}</p>
            <h2 className={styles.title}>{title}</h2>
            <p className={styles.text}>{text}</p>
            <div><Button href={cta.href} variant="primary" arrow>{cta.label}</Button></div>
          </div>
          <div className={styles.stack} aria-hidden="true">
            {images.map((img, i) => (
              <span key={img.src} className={styles.card} data-i={i}>
                <Image src={img.src} alt="" fill sizes="(min-width: 64em) 22vw, 60vw" className={styles.img} />
              </span>
            ))}
          </div>
        </div>
        <ul className={styles.features} role="list">
          {features.map(({ icon: Icon, title: t, text: d }) => (
            <li key={t} className={styles.feature}>
              <span className={styles.icon}><Icon size={20} aria-hidden="true" /></span>
              <span className={styles.fTitle}>{t}</span>
              <span className={styles.fText}>{d}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
