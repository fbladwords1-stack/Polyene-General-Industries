import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { Accent } from "@/components/ui/Accent";
import type { SiteText } from "@/content/site";
import type { Client } from "@/types";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import styles from "./ClientMarquee.module.css";

const slug = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/**
 * Finds a logo for a client: the CMS logo first, else a file dropped into
 * public/images/clients/<client-name-slug>.svg|png|webp (read at build time).
 * Logo files: [CLIENT TO PROVIDE]. The name shows until a file exists.
 */
function logoFor(c: Client): string | undefined {
  if (c.logo) return c.logo.src;
  const dir = path.join(process.cwd(), "public", "images", "clients");
  for (const ext of ["svg", "png", "webp"]) {
    const file = `${slug(c.name)}.${ext}`;
    if (fs.existsSync(path.join(dir, file))) return `/images/clients/${file}`;
  }
  return undefined;
}

/** Client heading; a contact card beside two logo rows that drift in opposite directions (pause on hover, static with reduced motion). */
export function ClientMarquee({ clients, text: t }: { clients: Client[]; text: SiteText["about"]["clients"] }) {
  const withLogos = clients.map((c) => ({ ...c, src: logoFor(c) }));
  const half = Math.ceil(withLogos.length / 2);
  const tile = (c: (typeof withLogos)[number], copy: number) => (
    <li key={`${c.name}-${copy}`} className={styles.tile} aria-hidden={copy > 0 || undefined}>
      {c.src ? (
        <Image src={c.src} alt={copy ? "" : c.name} width={160} height={56} unoptimized={c.src.endsWith(".svg")} className={styles.logo} />
      ) : (
        <span className={styles.name}>{c.name}</span>
      )}
    </li>
  );
  return (
    <section id="clients-testimonials" className={styles.section} aria-labelledby="clients-title">
      <Container>
        <Heading title={<span id="clients-title"><Accent text={t.title} /></span>} />
        <div className={styles.grid}>
          <div className={styles.talk} data-reveal="" data-fx="0">
            <p className={styles.talkTitle}>{t.cardTitle}</p>
            <div className={styles.talkFoot}>
              <p className={styles.talkSub}>{t.cardText}</p>
              <Button href="/contact/" arrow>Contact us now</Button>
            </div>
          </div>
          <div className={styles.rows} data-reveal="" data-fx="1">
            {[withLogos.slice(0, half), withLogos.slice(half)].map((row, r) => (
              <div key={r} className={styles.wrap}>
                {/* Four copies: two fill a wide screen, the other two make the loop seamless. */}
                <ul className={styles.track} role="list" aria-label={r ? "More clients" : "Clients"}>
                  {[0, 1, 2, 3].flatMap((copy) => row.map((c) => tile(c, copy)))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
