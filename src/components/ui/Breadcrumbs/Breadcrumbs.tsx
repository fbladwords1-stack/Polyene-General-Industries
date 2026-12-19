import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/seo/schema";
import styles from "./Breadcrumbs.module.css";

export interface Crumb {
  name: string;
  href: string;
}

/** Visible breadcrumbs plus BreadcrumbList JSON-LD. Home is added automatically. */
export function Breadcrumbs({ items, tone = "dark" }: { items: Crumb[]; tone?: "dark" | "light" }) {
  const all = [{ name: "Home", href: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className={tone === "light" ? styles.light : undefined}>
        <ol className={styles.list} role="list">
          {all.map((item, i) => {
            const last = i === all.length - 1;
            return (
              <li key={item.href} className={styles.item}>
                {last ? (
                  <span aria-current="page">{item.name}</span>
                ) : (
                  <>
                    <Link href={item.href}>{item.name}</Link>
                    <span className={styles.sep} aria-hidden="true">/</span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbSchema(all)} />
    </>
  );
}
