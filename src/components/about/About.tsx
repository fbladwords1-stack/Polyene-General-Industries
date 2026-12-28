import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Award, ImageAsset } from "@/types";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/sections/PageHero";
import { CountUp } from "@/components/ui/CountUp";
import { Accent } from "@/components/ui/Accent";
import type { SiteText } from "@/content/site";
import { LineArt } from "./LineArt";
import styles from "./About.module.css";

/** About hero: edge-to-edge photo, large H1 and the company statement. */
export function AboutHero({ text: t }: { text: SiteText["about"]["hero"] }) {
  return (
    <PageHero kicker={t.kicker} title={t.title}
      intro={t.intro}
      crumbs={[{ name: "Home", href: "/" }, { name: "About Us", href: "/about/" }]}
      image={t.image}
      underNav
    />
  );
}

export interface Fact { value: string; title: string; text: string }

/** Company introduction: two stacked photos beside a large heading and the story, then four tall fact cards. */
export function Journey({ title, story, photos, facts }: { title: string; story: string[]; photos: ImageAsset[]; facts: Fact[] }) {
  const [lead, ...rest] = story;
  return (
    <section className={styles.journey} aria-labelledby="journey-title">
      <div className={styles.wrap}>
        <div className={styles.intro}>
          <div className={styles.introPhotos}>
            {photos.map((p, i) => (
              <div key={p.src} className={styles.introPhoto} data-reveal="" data-fx={i}>
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 64em) 34vw, 50vw" className={styles.img} />
              </div>
            ))}
          </div>
          <div className={styles.introMain}>
            <h2 id="journey-title" className={styles.display}>
              <Accent text={title} />
            </h2>
            <div className={styles.introText} data-reveal="" data-fx="1">
              <p className={styles.lead}>{lead}</p>
              <div className={styles.introRest}>
                {rest.map((p) => <p key={p} className={styles.muted}>{p}</p>)}
              </div>
            </div>
            <div className={styles.actions}>
              <Button href="/products/" arrow>View all products</Button>
              <Button href="/resources/brochure-catalogue/">Download brochure</Button>
            </div>
          </div>
        </div>
        <ul className={styles.facts} role="list">
          {facts.map((f, i) => (
            <li key={f.title} className={styles.fact} data-reveal="" data-fx={i}>
              {i === 2 && <LineArt className={styles.factArt} />}
              <h3 className={styles.factTitle}>{f.title}</h3>
              <p className={styles.factText}>{f.text}</p>
              <p className={styles.factValue}>{f.value}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Reach: a wide photo with two cards beside it, and the statement underneath. */
export function Reach({ text: t }: { text: SiteText["about"]["reach"] }) {
  return (
    <section className={styles.reach} aria-labelledby="reach-title">
      <div className={styles.wrap}>
        <div className={styles.reachRow}>
          <div className={styles.reachPhoto} data-reveal="" data-fx="0">
            <Image src={t.image.src} alt={t.image.alt} fill sizes="(min-width: 64em) 52vw, 100vw" className={styles.img} />
          </div>
          <div className={`${styles.reachCard} ${styles.soft}`} data-reveal="" data-fx="1">
            <p className={styles.reachLabel}>{t.label}</p>
            <p className={styles.reachText}>{t.text}</p>
          </div>
          <div className={`${styles.reachCard} ${styles.amber}`} data-reveal="" data-fx="2">
            <p className={styles.reachValue}><CountUp to={t.number} /></p>
            <p className={styles.reachText}>{t.numberText}</p>
          </div>
        </div>
        <div className={styles.reachFoot}>
          <h2 id="reach-title" className={styles.display}><Accent text={t.title} /></h2>
          <Button href="/industries/" arrow>See the industries</Button>
        </div>
      </div>
    </section>
  );
}

export interface PracticeItem { id: string; title: string; intro: string; points: string[] }

/** Four topics as cards with a cut corner. One card is amber: the first, or the one being pointed at. */
export function Practice({ title, items }: { title: string; items: PracticeItem[] }) {
  return (
    <section className={styles.practice} aria-labelledby="practice-title">
      <div className={styles.wrap}>
        <h2 id="practice-title" className={styles.display}><Accent text={title} className={styles.amberWord} /></h2>
        <ul className={styles.practiceGrid} role="list">
          {items.map((it, i) => (
            <li key={it.id} id={it.id} className={styles.practiceCell} data-reveal="" data-fx={i}>
              <div className={styles.card}>
                <h3 className={styles.cardTitle}>
                  <Link href={`/about/${it.id}/#content`} className={styles.cardLink}>{it.title}</Link>
                </h3>
                <p className={styles.cardIntro}>{it.intro}</p>
                {it.points.length > 0 && (
                  <ul className={styles.points} role="list">
                    {it.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                )}
                <div className={styles.cardFoot}>
                  <span className={styles.cardNum} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <span className={styles.cardGo} aria-hidden="true"><ArrowUpRight size={18} strokeWidth={2} /></span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Awards as a grid of years, with a link to the full list in the last cell. */
export function Recognition({ awards, text: t }: { awards: Award[]; text: SiteText["about"]["awards"] }) {
  return (
    <section className={styles.awards} id="awards-memberships" aria-labelledby="awards-title">
      <div className={styles.wrap}>
        <h2 id="awards-title" className={styles.display}><Accent text={t.title} /></h2>
        <ul className={styles.awardGrid} role="list">
          {awards.map((a, i) => (
            <li key={a.year + a.title} className={styles.award} data-reveal="" data-fx={i % 4}>
              <p className={styles.awardYear}>{a.year}</p>
              <p className={styles.awardTitle}>{a.title}</p>
            </li>
          ))}
          <li className={`${styles.award} ${styles.awardMore}`} data-reveal="" data-fx="3">
            <p className={styles.awardTitle}>{t.text}</p>
            <Button href="/about/awards-memberships/#content" arrow>All awards</Button>
          </li>
        </ul>
      </div>
    </section>
  );
}
