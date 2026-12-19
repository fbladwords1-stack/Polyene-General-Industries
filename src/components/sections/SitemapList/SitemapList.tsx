import Link from "next/link";
import styles from "./SitemapList.module.css";

export interface SitemapGroup {
  title: string;
  links: { label: string; href: string }[];
}

export function SitemapList({ groups }: { groups: SitemapGroup[] }) {
  return (
    <div className={styles.grid}>
      {groups.map((g) => (
        <section key={g.title} className={styles.group}>
          <h2 className={styles.title}>{g.title}</h2>
          <ul role="list" className={styles.list}>
            {g.links.map((l) => (
              <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
