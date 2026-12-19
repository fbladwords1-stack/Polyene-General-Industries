import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import type { ImageAsset } from "@/types";
import styles from "./MadeHere.module.css";

interface Item { name: string; line: string; href: string; image?: ImageAsset }

/** Dark panel with an orange glow: a large figure beside the heading, then featured product cards. */
export function MadeHere({ figure, figureText, items }: { figure: string; figureText: string; items: Item[] }) {
  return (
    <section className={styles.section}>
      <span className={styles.glow} aria-hidden="true" />
      <Container className={styles.inner}>
        <div className={styles.top}>
          <Heading kicker="What we make" title="Popular products from our plant" tone="light" />
          <div className={styles.figure}>
            <p className={styles.figureValue}>{figure}</p>
            <p className={styles.figureText}>{figureText}</p>
            <div className={styles.figureAction}><Button href="/products/" variant="cta" arrow>All products</Button></div>
          </div>
        </div>
        <ul className={styles.grid} role="list">
          {items.map((p) => (
            <li key={p.href}>
              <Link href={p.href} className={styles.card}>
                <span className={styles.photo}>
                  {p.image && <Image src={p.image.src} alt="" fill sizes="(min-width: 64em) 22vw, (min-width: 40em) 45vw, 100vw" className={styles.img} />}
                  <span className={styles.go} aria-hidden="true"><ArrowUpRight size={18} /></span>
                </span>
                <span className={styles.meta}>
                  <span className={styles.line}>{p.line}</span>
                  <span className={styles.name}>{p.name}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
