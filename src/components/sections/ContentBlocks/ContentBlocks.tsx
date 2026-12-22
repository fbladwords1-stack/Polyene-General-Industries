import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { Reveal } from "@/components/ui/Reveal";
import { ClientLogos } from "@/components/sections/ClientLogos";
import { DownloadList } from "@/components/sections/DownloadList";
import { FaqList } from "@/components/sections/FaqList";
import { VideoEmbed } from "@/components/sections/VideoEmbed";
import { DocumentGallery } from "@/components/sections/DocumentGallery";
import type { Award, Client, ContentBlock, Download, Faq, ImageAsset, Milestone } from "@/types";
import styles from "./ContentBlocks.module.css";

// Loaded only when a page has a timeline block.
const Timeline = dynamic(() => import("@/components/sections/Timeline").then((m) => m.Timeline));

export interface BlockData {
  milestones?: Milestone[];
  awards?: Award[];
  memberships?: string[];
  clients?: Client[];
  downloads?: Download[];
  lines?: { slug: string; name: string }[];
  faqs?: Faq[];
}

/** Renders editorial content blocks for About, Capabilities and Resources pages. */
export function ContentBlocks({ blocks, data = {}, image, compact = false }: { blocks: ContentBlock[]; data?: BlockData; image?: ImageAsset; compact?: boolean }) {
  return (
    <div className={styles.blocks} data-compact={compact ? "" : undefined}>
      {blocks.map((block, i) => {
        const node = renderBlock(block, i);
        // A wide photo follows the first block on every page that has one.
        return i === 0 && image ? (
          <Fragment key={i}>
            {node}
            <figure className={styles.photo}>
              <Image src={image.src} alt={image.alt} fill sizes="(min-width: 80em) 75rem, 100vw" className={styles.photoImage} />
            </figure>
          </Fragment>
        ) : node;
      })}
    </div>
  );

  function renderBlock(block: ContentBlock, i: number) {
        switch (block.type) {
          case "text":
            return (
              <section key={i} className={styles.block}>
                {block.heading && <h2 className={styles.heading}>{block.heading}</h2>}
                <div className={styles.prose}>{block.body.map((p) => <p key={p}>{p}</p>)}</div>
              </section>
            );
          case "list":
            return (
              <section key={i} className={styles.block}>
                {block.heading && <h2 className={styles.heading}>{block.heading}</h2>}
                {block.intro && <p className={styles.prose}>{block.intro}</p>}
                <ul className={styles.list} data-cols={block.columns ?? 1} role="list">
                  {block.items.map((item, j) => (
                    <Reveal as="li" key={item} index={j % 6} className={styles.listItem}>
                      <span className={styles.num}>{String(j + 1).padStart(2, "0")}</span>
                      {item}
                    </Reveal>
                  ))}
                </ul>
              </section>
            );
          case "facts":
            return (
              <section key={i} className={styles.block}>
                {block.heading && <h2 className={styles.heading}>{block.heading}</h2>}
                <dl className={styles.facts}>
                  {block.items.map((f) => (
                    <div key={f.label} className={styles.fact}>
                      <dt>{f.label}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            );
          case "placeholder":
            return (
              <section key={i} className={styles.block}>
                {block.heading && <h2 className={styles.heading}>{block.heading}</h2>}
                <p className={styles.placeholder}>{block.note}</p>
              </section>
            );
          case "timeline":
            return data.milestones ? (
              <section key={i} className={styles.block} aria-label="Timeline">
                <Timeline milestones={data.milestones} />
              </section>
            ) : null;
          case "awards":
            return (
              <section key={i} className={styles.block}>
                <h2 className={styles.heading}>Awards</h2>
                <ol className={styles.awards} role="list">
                  {(data.awards ?? []).map((a, j) => (
                    <Reveal as="li" key={`${a.year}-${a.title}`} index={j % 6} className={styles.award}>
                      <span className={styles.year}>{a.year}</span>
                      <span>
                        <span className={styles.awardTitle}>{a.title}</span>
                        <span className={styles.awardText}>{a.description}</span>
                      </span>
                    </Reveal>
                  ))}
                </ol>
                {data.memberships && (
                  <>
                    <h2 className={styles.heading}>Memberships</h2>
                    <ul className={styles.chips} role="list">
                      {data.memberships.map((m) => <li key={m}>{m}</li>)}
                    </ul>
                  </>
                )}
              </section>
            );
          case "clients":
            return (
              <section key={i} className={styles.block}>
                <h2 className={styles.heading}>Clients</h2>
                <ul className={styles.clients} role="list">
                  {(data.clients ?? []).map((c) => (
                    <li key={c.name} className={styles.client}>
                      <span className={styles.clientName}>{c.name}</span>
                      <span className={styles.clientSector}>{c.sector}</span>
                    </li>
                  ))}
                </ul>
                {data.clients && <ClientLogos clients={data.clients} />}
              </section>
            );
          case "downloads":
            return (
              <section key={i} className={styles.block} aria-label="Downloads">
                <DownloadList
                  downloads={(data.downloads ?? []).filter((d) => d.type === block.filter)}
                  lines={data.lines ?? []}
                  filterable={block.filter === "datasheet"}
                />
              </section>
            );
          case "faqs":
            return (
              <section key={i} className={styles.block} aria-label="Questions">
                <FaqList faqs={data.faqs ?? []} />
              </section>
            );
          case "links":
            return (
              <section key={i} className={styles.block}>
                {block.heading && <h2 className={styles.heading}>{block.heading}</h2>}
                <ul className={styles.links} role="list">
                  {block.items.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                      {l.description && <span> {l.description}</span>}
                    </li>
                  ))}
                </ul>
              </section>
            );
          case "documents":
            return (
              <section key={i} className={styles.block}>
                {block.heading && <h2 className={styles.heading}>{block.heading}</h2>}
                {block.intro && <p className={styles.prose}>{block.intro}</p>}
                <DocumentGallery items={block.items} />
              </section>
            );
          case "video":
            return (
              <section key={i} className={styles.block}>
                {block.heading && <h2 className={styles.heading}>{block.heading}</h2>}
                <VideoEmbed id={block.youtubeId} title={block.title} />
                {block.caption && <p className={styles.prose}>{block.caption}</p>}
              </section>
            );
          default:
            return null;
        }
  }
}
