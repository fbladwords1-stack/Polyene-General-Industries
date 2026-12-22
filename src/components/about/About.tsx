import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import type { Award, Client, ImageAsset } from "@/types";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/sections/PageHero";
import { CountUp } from "@/components/ui/CountUp";
import { JourneyFacts } from "./JourneyFacts";
import styles from "./About.module.css";

export const Chip = ({ children, light }: { children: string; light?: boolean }) => (
  <p className={`${styles.chip} ${light ? styles.chipLight : ""}`}><span className={styles.square} aria-hidden="true" />{children}</p>
);
const stripNotes = (s: string) => s.replace(/\s*\[[^\]]*\]/g, "").trim();

/** Pactum about hero: edge-to-edge photo, large H1, "Our story" label with the company statement. */
export function AboutHero({ image }: { image: ImageAsset }) {
  return (
    <PageHero
      kicker="Our story"
      title="About Polyene"
      intro="We are a family-run engineering company in Chennai, making hollow HDPE products in one piece since 1958. Our work is built on one process, clear prices and products that last on site."
      crumbs={[{ name: "Home", href: "/" }, { name: "About Us", href: "/about/" }]}
      image={image}
      underNav
    />
  );
}

/** "Our journey" (Pactum split): photo left; heading, story, buttons and topic links right; then three ruled fact cells. */
/**
 * Journey (Pactum home "We help clients" block): large statement on the left, then a label
 * and the story with buttons on the right; a ruled row of three cells (the first one, or the
 * hovered one, is dark with a bar under it) sitting directly on a full-width photo with
 * check pills over its lower left.
 */
export function Journey({ story, points, facts }: { story: string[]; points: string[]; facts: { title: string; text: string; image: ImageAsset }[] }) {
  const [lead, ...rest] = story;
  return (
    <section className={styles.journey} aria-labelledby="journey-title">
      <div className={styles.wrap}>
        <h2 id="journey-title" className={styles.journeyTitle}>
          Moulding trust and <span className={styles.chAccent}>quality</span> through six decades of hollow HDPE in Chennai.
        </h2>
        <div className={styles.journeyRow}>
          <p className={`${styles.plainTag} ${styles.fx}`} data-reveal="" data-fx="0"><span className={styles.square} aria-hidden="true" />Our journey since 1958</p>
          <div className={`${styles.journeyText} ${styles.fx}`} data-reveal="" data-fx="1">
            <p className={styles.journeyLead}>{lead}</p>
            {rest.map((p) => <p key={p.slice(0, 20)} className={styles.journeyMuted}>{p}</p>)}
            <div className={styles.journeyActions}>
              <Button href="/products/" arrow>View all products</Button>
              <Button href="/resources/brochure-catalogue/" variant="secondary">Download brochure</Button>
            </div>
          </div>
        </div>
        <JourneyFacts facts={facts} points={points} />
      </div>
    </section>
  );
}

/** Four topics as wide rows in a bordered box: number, kicker and title, intro, key points. */
export function Practice({ items }: { items: { id: string; kicker: string; title: string; intro: string; points: string[] }[] }) {
  return (
    <section className={styles.practice} aria-labelledby="practice-title">
      <div className={styles.wrap}>
        <div className={`${styles.split13} ${styles.sectionHead} ${styles.fx}`} data-reveal="" data-fx="0">
          <div><Chip light>How we work</Chip></div>
          <h2 id="practice-title" className={styles.h2}>Plant, quality and responsibility, built into every <span className={styles.accentSoft}>product</span></h2>
        </div>
        <ul className={styles.practiceGrid} role="list">
          {items.map((it, i) => (
            <li key={it.id} id={it.id} className={`${styles.card} ${styles.fx}`} data-reveal="" data-fx={i}>
              <span className={styles.cardNum}>{String(i + 1).padStart(2, "0")}</span>
              <div className={styles.cardHead}>
                <span className={styles.cardKicker}>{it.kicker}</span>
                <h3 className={styles.cardTitle}>{it.title}</h3>
              </div>
              <p className={styles.cardIntro}>{it.intro}</p>
              {it.points.length > 0 && (
                <ul className={styles.points} role="list">
                  {it.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Stand-in artwork for client logos and award marks. Replace with the real files before launch. */
const PLACEHOLDER_LOGO = "/images/clients/placeholder-logo.svg";

export function ClientsRecognition({ clients, awards, memberships }: { clients: Client[]; awards: Award[]; memberships: string[] }) {
  const tiles = clients;
  return (
    <section className={styles.clients} id="clients-testimonials" aria-labelledby="clients-title">
      <div className={styles.wrap}>
        <div className={`${styles.split13} ${styles.sectionHead} ${styles.fx}`} data-reveal="" data-fx="0">
          <div><Chip>Our clients</Chip></div>
          <h2 id="clients-title" className={styles.h2}>Trusted by builders and <span className="accent-word">hospitals</span></h2>
        </div>
        <ul className={styles.logoGrid} role="list">
          {tiles.map((c) => (
            <li key={c.name} className={`${styles.logoTile} ${styles.fx}`} data-reveal="" data-fx={tiles.indexOf(c) % 5}>
              {/* Placeholder logo for every client until Polyene supplies the real files. */}
              <Image src={PLACEHOLDER_LOGO} alt={c.name} width={109} height={34} className={styles.logo} unoptimized />
            </li>
          ))}
          <li className={styles.logoMore}>
            <p className={styles.logoMoreText}>And builders, hospitals and manufacturers across India.</p>
            <Link href="/request-a-quote/" className={styles.logoMoreLink}>Work with us <ArrowRight size={16} aria-hidden="true" /></Link>
          </li>
        </ul>
        <div className={`${styles.recognition} ${styles.fx}`} id="awards-memberships" data-reveal="" data-fx="0">
          <h3 className={styles.h3}><span className="accent-word">60+ Years</span> of moulding, awards and recognition</h3>
          <ul className={styles.badges} role="list">
            {awards.map((a) => (
              <li key={a.year + a.title} className={styles.badge} title={stripNotes(a.description)}>
                <Image src={PLACEHOLDER_LOGO} alt="" width={109} height={34} className={styles.badgeLogo} unoptimized />
                <span className="visually-hidden">{a.year}, {a.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Pactum image band: tall photo with a white card in the lower left carrying the statement and one figure. */
export function PhotoBand({ image }: { image: ImageAsset }) {
  return (
    <section className={styles.band} aria-label="Reach" data-reveal="" data-zoom="">
      <Image src={image.src} alt="" fill sizes="100vw" className={styles.bandImg} />
      <div className={`${styles.wrap} ${styles.bandInner}`}>
        <div className={`${styles.bandCard} ${styles.fx}`} data-reveal="" data-fx="0">
          <p className={styles.bandText}>Delivering quality across industries and cities.</p>
          <div className={styles.bandStat}>
            <MapPin size={22} strokeWidth={1.6} aria-hidden="true" className={styles.bandIcon} />
            <p className={styles.bandValue}><CountUp to={12} /></p>
            <p className={styles.bandLabel}>Cities with Polychute projects</p>
          </div>
        </div>
      </div>
    </section>
  );
}
