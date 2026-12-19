import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import type { Award, Client, ImageAsset } from "@/types";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/seo/schema";
import styles from "./About.module.css";

export const Chip = ({ children, light }: { children: string; light?: boolean }) => (
  <p className={`${styles.chip} ${light ? styles.chipLight : ""}`}><span className={styles.square} aria-hidden="true" />{children}</p>
);
const stripNotes = (s: string) => s.replace(/\s*\[[^\]]*\]/g, "").trim();

/** Centered title hero: tag, 72px H1, bottom row with thumbnails + caption and the plant location. */
export function AboutHero({ thumbs }: { thumbs: ImageAsset[] }) {
  return (
    <section className={styles.hero}>
      <JsonLd data={breadcrumbSchema([{ name: "Home", href: "/" }, { name: "About Us", href: "/about/" }])} />
      <div className={`${styles.wrapFull} ${styles.heroInner}`}>
        <div className={styles.heroCenter}>
          <Chip>Who we are</Chip>
          <h1 className={styles.heroTitle}>About Polyene</h1>
        </div>
        <div className={styles.heroBottom}>
          <div className={styles.people}>
            <span className={styles.stack} aria-hidden="true">
              {thumbs.map((t) => (
                <span key={t.src} className={styles.thumb}><Image src={t.src} alt="" fill sizes="50px" className={styles.img} /></span>
              ))}
              <span className={styles.count}>60+</span>
            </span>
            <span className={styles.peopleText}>Years of family-run<br />moulding in Chennai</span>
          </div>
          <p className={styles.coords}>13.0108° N, 80.2120° E</p>
        </div>
      </div>
    </section>
  );
}

/** Photo left, orange panel right with the company statement, buttons and a running "1958 SINCE" line. */
export function OrangeSplit({ image }: { image: ImageAsset }) {
  const line = "1958 SINCE - 1958 SINCE - 1958 SINCE - ";
  return (
    <section className={styles.split} aria-label="Company statement">
      <div className={styles.splitPhoto}><Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 64em) 56vw, 100vw" className={styles.img} /></div>
      <div className={styles.splitPanel}>
        <p className={styles.splitText}>
          We are a family-run engineering company in Chennai, making hollow HDPE products in one piece since 1958.
          Our work is built on one process, clear prices and products that last on site.
        </p>
        <div className={styles.splitActions}>
          <Button href="#founders-people" arrow>Meet our people</Button>
          <Link href="/resources/brochure-catalogue/" className={styles.downloadLink}>Download brochure <Download size={16} aria-hidden="true" /></Link>
        </div>
        <p className={styles.since} aria-hidden="true"><span>{line}</span><span>{line}</span></p>
      </div>
    </section>
  );
}

/** "Our journey": chip left, headline right; then founder card, story, and topic links. */
export function Journey({ story, topics, image }: { story: string[]; topics: { label: string; href: string }[]; image: ImageAsset }) {
  return (
    <section className={styles.journey} aria-labelledby="journey-title">
      <div className={styles.wrap}>
        <div className={styles.split13}>
          <div><Chip>Our journey</Chip></div>
          <h2 id="journey-title" className={styles.h2}>Moulding trust and <span className="accent-word">quality</span> through six decades in Chennai</h2>
        </div>
        <div className={styles.journeyGrid}>
          <figure className={styles.founder}>
            <Image src={image.src} alt={image.alt} fill sizes="(min-width: 64em) 25vw, 100vw" className={styles.img} />
            <figcaption>
              <span className={styles.founderName}>Founded in 1958</span>
              <span className={styles.founderRole}>by the late Mr M. Parthasarathy</span>
            </figcaption>
          </figure>
          <div className={styles.story}>
            <h3 className={styles.h3}>Our story</h3>
            {story.map((p) => <p key={p.slice(0, 20)} className={styles.body}>{p}</p>)}
          </div>
          <div className={styles.topics}>
            <h3 className={styles.h3}>Explore the company</h3>
            <ul role="list">
              {topics.map((t) => (
                <li key={t.href}><a href={t.href} className={styles.topic}>{t.label}<ArrowRight size={18} aria-hidden="true" /></a></li>
              ))}
            </ul>
            <Button href="/products/" arrow>View all products</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Four topic cards; rows share a subgrid so numbers, titles, text and lists line up across cards. */
export function Practice({ items }: { items: { id: string; kicker: string; title: string; intro: string; points: string[] }[] }) {
  return (
    <section className={styles.practice} aria-labelledby="practice-title">
      <div className={styles.wrap}>
        <div className={styles.split13}>
          <div><Chip light>How we work</Chip></div>
          <h2 id="practice-title" className={`${styles.h2} ${styles.h2Light}`}>Plant, quality and <span className="accent-word">responsibility</span></h2>
        </div>
        <ul className={styles.practiceGrid} role="list">
          {items.map((it, i) => (
            <li key={it.id} id={it.id} className={styles.card}>
              <p className={styles.cardTop}><span className={styles.cardNum}>0{i + 1}</span><span className={styles.cardKicker}>{it.kicker}</span></p>
              <h3 className={`${styles.h3} ${styles.h3Light}`}>{it.title}</h3>
              <p className={styles.cardIntro}>{it.intro}</p>
              <ul className={styles.points} role="list">
                {it.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Client tiles (logo when supplied, else the name), then recognition: awards and memberships. */
export function ClientsRecognition({ clients, awards, memberships }: { clients: Client[]; awards: Award[]; memberships: string[] }) {
  const tiles = clients;
  return (
    <section className={styles.clients} id="clients-testimonials" aria-labelledby="clients-title">
      <div className={styles.wrap}>
        <div className={styles.centerHead}>
          <Chip>Our clients</Chip>
          <h2 id="clients-title" className={styles.h2}>Trusted by builders and <span className="accent-word">hospitals</span></h2>
        </div>
        <ul className={styles.logoGrid} role="list">
          {tiles.map((c) => (
            <li key={c.name} className={styles.logoTile}>
              {c.logo ? <Image src={c.logo.src} alt={c.name} width={c.logo.width} height={c.logo.height} className={styles.logo} /> : (
                <span className={styles.logoName}>{c.name}<span className={styles.logoSector}>{c.sector}</span></span>
              )}
            </li>
          ))}
        </ul>
        <div className={styles.recognition} id="awards-memberships">
          <h3 className={styles.h3}><span className="accent-word">60+ Years</span> of moulding, awards and recognition</h3>
          <ul className={styles.badges} role="list">
            {awards.map((a) => (
              <li key={a.year + a.title} className={styles.badge} title={stripNotes(a.description)}>
                <span className={styles.badgeRing} aria-hidden="true" />
                <span className={styles.badgeYear}>{a.year}</span>
                <span className={styles.badgeName}>{a.title.replace(/, finalist$/, "").replace(/s$/, "")}</span>
                {/finalist/i.test(a.title) && <span className={styles.badgeTag}>Finalist</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Full-width photo band with a statement (left) and one figure (bottom right). */
export function PhotoBand({ image }: { image: ImageAsset }) {
  return (
    <section className={styles.band} aria-label="Reach">
      <Image src={image.src} alt="" fill sizes="100vw" className={styles.bandImg} />
      <div className={`${styles.wrap} ${styles.bandInner}`}>
        <p className={styles.bandText}>Delivering quality across industries and cities.</p>
        <div className={styles.bandStat}>
          <p className={styles.bandValue}>12</p>
          <p className={styles.bandLabel}>Cities with Polychute projects</p>
        </div>
      </div>
    </section>
  );
}
