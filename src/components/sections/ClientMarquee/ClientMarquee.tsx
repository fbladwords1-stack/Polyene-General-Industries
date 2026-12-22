import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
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

/** Client heading, an endless logo row (pauses on hover; static with reduced motion), then a contact row. */
export function ClientMarquee({ clients }: { clients: Client[] }) {
  const withLogos = clients.map((c) => ({ ...c, src: logoFor(c) }));
  const tile = (c: (typeof withLogos)[number], copy = false) => (
    <li key={`${c.name}${copy ? "-b" : ""}`} className={styles.tile} aria-hidden={copy || undefined}>
      {c.src ? (
        <Image src={c.src} alt={copy ? "" : c.name} width={160} height={56} unoptimized={c.src.endsWith(".svg")} className={styles.logo} />
      ) : (
        <span className={styles.name}>{c.name}</span>
      )}
    </li>
  );
  return (
    <section className={styles.section} aria-labelledby="clients-title">
      <Container className={styles.head}>
        <Heading tone="light" kicker="Our clients" title={<span id="clients-title">Builders and hospitals that work with <span className="accent-word">us</span></span>} />
        <p className={styles.sub}>Construction companies, hospitals and manufacturers across India.</p>
      </Container>
      {/* The slider runs inside the inner container, so its ends line up with the heading. */}
      <Container>
        <div className={styles.wrap}>
          <ul className={styles.track} role="list" aria-label="Clients">
            {withLogos.map((c) => tile(c))}
            {withLogos.map((c) => tile(c, true))}
          </ul>
        </div>
      </Container>
      <Container>
        <div className={styles.talk}>
          <div className={styles.talkText}>
            <p className={styles.talkTitle}>Open a conversation</p>
            <p className={styles.talkSub}>Not sure which product fits your job? Our team will help you choose.</p>
          </div>
          <Button href="/contact/" arrow>Contact us now</Button>
        </div>
      </Container>
    </section>
  );
}
