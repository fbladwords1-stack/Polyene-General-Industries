"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ContentBlocks, type BlockData } from "@/components/sections/ContentBlocks";
import { VideoEmbed } from "@/components/sections/VideoEmbed";
import { cx } from "@/lib/utils";
import type { ContentBlock, ContentPage, ImageAsset } from "@/types";
import { MilestoneBars } from "@/components/sections/MilestoneBars";
import { glideTo, markQuietNavigation, sectionY } from "@/components/layout/PageTransition";
import { Highlight } from "./Highlight";
import styles from "./AboutArticle.module.css";

const num = (i: number) => String(i + 1).padStart(2, "0");

/**
 * About tabs (Pactum service-detail layout). The sidebar works like tabs: a
 * click swaps the panel in place and updates the address, so each topic still
 * has its own URL for sharing and search, but nothing reloads.
 */
export function AboutArticle({
  pages,
  initial,
  images,
  data,
}: {
  pages: ContentPage[];
  initial: string;
  images: Record<string, ImageAsset | undefined>;
  data: BlockData;
}) {
  const [active, setActive] = useState(initial);
  const panelRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const index = Math.max(0, pages.findIndex((p) => p.slug === active));
  const page = pages[index];

  // Back and forward buttons move between tabs.
  useEffect(() => {
    const onPop = () => {
      const slug = window.location.pathname.split("/").filter(Boolean)[1];
      if (slug && pages.some((p) => p.slug === slug)) setActive(slug);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [pages]);

  useEffect(() => {
    barRef.current?.style.setProperty("--w", String((index + 1) / pages.length));
  }, [index, pages.length]);

  useEffect(() => {
    document.title = `${page.title} | Polyene`;
  }, [page]);

  const open = useCallback(
    (e: MouseEvent<HTMLAnchorElement>, slug: string) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      if (slug === active) return;
      setActive(slug);
      markQuietNavigation(`/about/${slug}/`);
      window.history.pushState(null, "", `/about/${slug}/`);
      // Glide to the top of the content, clear of the header, unless it is already there.
      const content = document.getElementById("content");
      if (content) {
        const y = sectionY(content);
        if (Math.abs(y - window.scrollY) > 8) glideTo(y, 900);
      }
    },
    [active],
  );

  const [first, ...rest] = page.blocks;
  const leadBlock = first?.type === "text" ? first : undefined;
  const blocks = leadBlock ? rest : page.blocks;
  const image = images[page.slug];
  let n = 0;
  let lists = 0;

  return (
    <div id="content">
    <Container className={styles.wrap}>
      <aside className={styles.aside}>
        <nav className={styles.tabs} aria-label="About Polyene">
          <div className={styles.tabsHead}>
            <p className={styles.tabsTitle}>About Polyene</p>
            <span className={styles.tabsCount}>{num(index)}<span>/{num(pages.length - 1)}</span></span>
          </div>
          <span className={styles.progress} aria-hidden="true"><span ref={barRef} /></span>
          <ul role="list">
            {pages.map((p, i) => (
              <li key={p.slug}>
                <a
                  href={`/about/${p.slug}/`}
                  onClick={(e) => open(e, p.slug)}
                  className={cx(styles.tab, p.slug === active && styles.tabOn)}
                  aria-current={p.slug === active ? "page" : undefined}
                >
                  <span className={styles.tabNum}>{num(i)}</span>
                  <span className={styles.tabLabel}>{p.kicker}</span>
                  <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" className={styles.tabArrow} />
                </a>
              </li>
            ))}
          </ul>
          <Link href="/about/" className={styles.overview}>
            Company overview <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
          </Link>
        </nav>
        <div className={styles.cta}>
          <p className={styles.ctaTitle}>Need a quotation?</p>
          <p className={styles.ctaText}>Tell us the product, quantity and delivery city. We reply within one working day.</p>
          <Button href="/request-a-quote/" variant="cta" arrow>Request a quote</Button>
        </div>
      </aside>

      <div ref={panelRef} className={styles.panelWrap}>
        <article key={page.slug} className={styles.panel} aria-live="polite">
          <header className={styles.head}>
            <div className={styles.headMeta}>
              <span className={styles.chip}>{page.kicker}</span>
              <span className={styles.count}>{num(index)} / {num(pages.length - 1)}</span>
            </div>
            <h2 className={styles.title}>{page.title}</h2>
            <p className={styles.intro}>{page.intro}</p>
          </header>

          {image && (
            <figure className={styles.photo}>
              <Image src={image.src} alt={image.alt} fill sizes="(min-width: 64em) 52rem, 100vw" className={styles.photoImg} priority />
            </figure>
          )}

          {leadBlock && (
            <section className={cx(styles.card, styles.leadCard)}>
              {leadBlock.heading && <p className={styles.leadLabel}>{leadBlock.heading}</p>}
              <p className={styles.lead}><Highlight text={leadBlock.body[0]} /></p>
              {leadBlock.body.length > 1 && <div className={styles.prose}>{leadBlock.body.slice(1).map((p) => <p key={p}><Highlight text={p} /></p>)}</div>}
            </section>
          )}

          {blocks.map((b, i) => {
            const numbered = "heading" in b && b.heading ? num(n++) : undefined;
            const tone = b.type === "list" ? (lists++ % 2 === 0 ? "tiles" : "dark") : undefined;
            return <Block key={i} block={b} data={data} number={numbered} tone={tone} />;
          })}

          <nav className={styles.pager} aria-label="Next topic">
            {pages[index + 1] ? (
              <a href={`/about/${pages[index + 1].slug}/`} onClick={(e) => open(e, pages[index + 1].slug)} className={styles.next}>
                <span className={styles.nextLabel}>Next</span>
                <span className={styles.nextTitle}>{pages[index + 1].kicker}</span>
                <span className={styles.nextChip} aria-hidden="true"><ArrowUpRight size={18} strokeWidth={2} /></span>
              </a>
            ) : (
              <a href={`/about/${pages[0].slug}/`} onClick={(e) => open(e, pages[0].slug)} className={styles.next}>
                <span className={styles.nextLabel}>Back to the start</span>
                <span className={styles.nextTitle}>{pages[0].kicker}</span>
                <span className={styles.nextChip} aria-hidden="true"><ArrowUpRight size={18} strokeWidth={2} /></span>
              </a>
            )}
          </nav>
        </article>
      </div>
    </Container>
    </div>
  );
}

function Head({ heading, number, dark }: { heading?: string; number?: string; dark?: boolean }) {
  if (!heading) return null;
  return (
    <div className={cx(styles.headRow, dark && styles.h3Dark)}>
      {number && <span className={styles.h3Num} aria-hidden="true">{number}</span>}
      <Reveal as="h3" variant="mask" className={cx(styles.h3, dark && styles.h3Dark)}>{heading}</Reveal>
    </div>
  );
}

/** Brand-shaped marker (our button corner) with the item number. */
function Marker({ i }: { i: number }) {
  return <span className={styles.marker} aria-hidden="true">{num(i)}</span>;
}

function Block({ block, data, number, tone }: { block: ContentBlock; data: BlockData; number?: string; tone?: "tiles" | "dark" }) {
  switch (block.type) {
    case "text":
      // Editorial split: heading left, words right. No card.
      return (
        <section className={styles.editorial}>
          <div className={styles.editorialHead}>
            {number && <span className={styles.bigNum} aria-hidden="true">{number}</span>}
            {block.heading && <Reveal as="h3" variant="mask" className={styles.h3}>{block.heading}</Reveal>}
          </div>
          <div className={styles.prose}>
            {block.body.map((p, j) => <Reveal as="p" key={p} index={j} className={/^(19|20)\d{2}s/.test(p) ? styles.eraPara : undefined}><Highlight text={p} /></Reveal>)}
          </div>
        </section>
      );
    case "list":
      if (tone === "dark") {
        // Dark panel with numbered rows and a sliding arrow.
        return (
          <section className={styles.darkPanel}>
            <Head heading={block.heading} number={number} dark />
            {block.intro && <p className={styles.darkIntro}>{block.intro}</p>}
            <ol className={styles.rows} role="list">
              {block.items.map((item, j) => (
                <Reveal as="li" key={item} index={j % 8} className={styles.row}>
                  <span className={styles.rowNum}>{num(j)}</span>
                  <span className={styles.rowText}>{item}</span>
                  <ArrowUpRight size={18} strokeWidth={2} aria-hidden="true" className={styles.rowArrow} />
                </Reveal>
              ))}
            </ol>
          </section>
        );
      }
      // Tiles that fill dark on hover.
      return (
        <section className={styles.tilesBlock}>
          <Head heading={block.heading} number={number} />
          {block.intro && <p className={styles.prose}>{block.intro}</p>}
          <ol className={styles.tiles} role="list" data-count={block.items.length > 4 ? "many" : "few"}>
            {block.items.map((item, j) => (
              <Reveal as="li" key={item} index={j % 8} className={styles.tileItem}>
                <Marker i={j} />
                <span className={styles.tileText}>{item}</span>
              </Reveal>
            ))}
          </ol>
        </section>
      );
    case "facts":
      // Spec sheet: big values on a white sheet.
      return (
        <section className={styles.sheet}>
          <Head heading={block.heading} number={number} />
          <dl className={styles.facts}>
            {block.items.map((f, j) => (
              <Reveal key={f.label} index={j % 8} className={styles.fact}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </Reveal>
            ))}
          </dl>
        </section>
      );
    case "placeholder":
      return (
        <section className={styles.note}>
          <span className={styles.noteTag}>To confirm</span>
          <div>
            {block.heading && <p className={styles.noteTitle}>{block.heading}</p>}
            <p>{block.note}</p>
          </div>
        </section>
      );
    case "video":
      return (
        <section className={styles.darkPanel}>
          <Head heading={block.heading} number={number} dark />
          <VideoEmbed id={block.youtubeId} title={block.title} />
          {block.caption && <p className={styles.darkIntro}>{block.caption}</p>}
        </section>
      );
    case "links":
      return (
        <section className={styles.tilesBlock}>
          <Head heading={block.heading} number={number} />
          <ul className={styles.linkList} role="list">
            {block.items.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={styles.linkRow}>
                  {l.label}
                  <span className={styles.linkChip} aria-hidden="true"><ArrowUpRight size={16} strokeWidth={2} /></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      );
    case "timeline":
      return data.milestones ? <section className={styles.sheet}><MilestoneBars milestones={data.milestones} pinned /></section> : null;
    default:
      // Awards and clients keep their existing site sections.
      return (
        <section className={styles.sheet}>
          <ContentBlocks blocks={[block]} data={data} compact />
        </section>
      );
  }
}
