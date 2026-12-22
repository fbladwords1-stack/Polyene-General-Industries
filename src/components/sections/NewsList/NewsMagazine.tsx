import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import type { NewsItem } from "@/types";
import { href, Meta, StoryCard, Swap } from "./NewsCard";
import styles from "./NewsList.module.css";

function Head({ id, title, link }: { id: string; title: string; link?: { label: string; href: string } }) {
  return (
    <div className={styles.head}>
      <h2 id={id} className={styles.headTitle}>{title}</h2>
      {link && (
        <Link href={link.href} className={styles.seeAll}>
          {link.label} <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

/** Split featured story: solid panel with the text on the left, photo on the right. */
export function NewsHero({ item }: { item: NewsItem }) {
  return (
    <div className={styles.block}>
    <Container>
      <article className={styles.hero}>
        <div className={styles.heroText}>
          <p className={styles.heroKicker}>Latest from Polyene</p>
          <h2 className={styles.heroTitle}>
            <Link href={href(item)} className={styles.link}>{item.title}</Link>
          </h2>
          <p className={styles.heroSummary}>{item.summary}</p>
          <Meta item={item} light />
          <span className={styles.heroCta} aria-hidden="true">Read the story <Swap size={16} /></span>
        </div>
        <div className={styles.heroMedia}>
          {item.cover && <Image src={item.cover.src} alt={item.cover.alt} fill priority sizes="(min-width: 64em) 50vw, 100vw" className={styles.img} />}
        </div>
      </article>
    </Container>
    </div>
  );
}

/** A row of four photo cards. */
export function NewsRow({ items, title = "Latest stories" }: { items: NewsItem[]; title?: string }) {
  return (
    <section className={styles.block} aria-labelledby="latest-row">
      <Container>
        <Head id="latest-row" title={title} link={{ label: "See all", href: "#all-stories" }} />
        <ul className={styles.row} role="list">
          {items.map((n) => <li key={n.slug}><StoryCard item={n} /></li>)}
        </ul>
      </Container>
    </section>
  );
}

/** One card per lecture year: poster photo, the year large, then format and sessions. */
export function NewsLectures({ items }: { items: NewsItem[] }) {
  const sessions = (n: NewsItem) => n.programme?.filter((r) => r.item.includes(":")).length || 1;
  const format = (n: NewsItem) => (/webinar/i.test(n.title) ? "Webinar" : "Lecture");
  return (
    <section className={styles.block} aria-labelledby="lectures">
      <Container>
        <Head id="lectures" title="Endowment Lecture" link={{ label: "About the lecture", href: "/about/endowment-lecture/" }} />
        <ul className={styles.lectures} role="list">
          {items.map((n) => (
            <li key={n.slug}>
              <article className={styles.lecture}>
                <div className={styles.lectureMedia}>
                  {n.cover && <Image src={n.cover.src} alt="" fill sizes="(min-width: 64em) 20vw, (min-width: 40em) 33vw, 50vw" className={styles.img} />}
                  <span className={styles.cardChip} aria-hidden="true"><Swap size={16} /></span>
                </div>
                <h3 className={styles.lectureYear}>
                  <Link href={href(n)} className={styles.link}>{n.date ? n.date.slice(0, 4) : n.dateLabel}</Link>
                </h3>
                <p className={styles.lectureInfo}>
                  {format(n)} <span aria-hidden="true">·</span> {sessions(n)} {sessions(n) === 1 ? "session" : "sessions"}
                </p>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** Wide photo banner with the title over a dark gradient. */
export function NewsBanner({ item, label }: { item: NewsItem; label: string }) {
  return (
    <section className={styles.block}>
      <Container>
        <article className={styles.banner}>
          {item.cover && <Image src={item.cover.src} alt="" fill sizes="100vw" className={styles.img} />}
          <div className={styles.bannerText}>
            <p className={styles.bannerLabel}>{label}</p>
            <h2 className={styles.bannerTitle}>
              <Link href={href(item)} className={styles.link}>{item.title}</Link>
            </h2>
            <p className={styles.bannerSummary}>{item.summary}</p>
          </div>
          <span className={styles.bannerChip} aria-hidden="true"><Swap /></span>
        </article>
      </Container>
    </section>
  );
}
