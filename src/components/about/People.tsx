import Image from "next/image";
import type { ImageAsset } from "@/types";
import { Accent } from "@/components/ui/Accent";
import { LineArt } from "./LineArt";
import styles from "./People.module.css";

export interface Leader { name: string; role: string; note: string }
export interface Team extends Leader { image: ImageAsset }

/** Heading and a short text on the left; the two leaders as large cards on the right; the three teams with photos across the full width below. */
export function People({ title, text, leaders, teams }: { title: string; text: string; leaders: Leader[]; teams: Team[] }) {
  return (
    <section id="founders-people" className={styles.section} aria-labelledby="leaders-title">
      <div className={styles.wrap}>
        <div className={styles.side}>
          <h2 id="leaders-title" className={styles.title}><Accent text={title} /></h2>
          <p className={styles.sideText}>{text}</p>
        </div>
        <div className={styles.leaders}>
          {leaders.map((l, i) => (
            <article key={l.name} className={styles.leader} data-reveal="" data-fx={i}>
              {i === 0 && <LineArt className={styles.art} />}
              <p className={styles.role}><span className={styles.mark} aria-hidden="true" />{l.role}</p>
              <div className={styles.leaderText}>
                <h3 className={styles.leaderName}>{l.name}</h3>
                <p className={styles.note}>{l.note}</p>
              </div>
            </article>
          ))}
        </div>
        <div className={styles.teams}>
          {teams.map((t, i) => (
            <article key={t.name} className={styles.team} data-reveal="" data-fx={i}>
              <div className={styles.photo}><Image src={t.image.src} alt={t.image.alt} fill sizes="(min-width: 64em) 22vw, (min-width: 48em) 33vw, 100vw" className={styles.img} /></div>
              <div className={styles.teamText}>
                <p className={styles.role}><span className={styles.mark} aria-hidden="true" />{t.role}</p>
                <h3 className={styles.teamName}>{t.name}</h3>
                <p className={styles.note}>{t.note}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
