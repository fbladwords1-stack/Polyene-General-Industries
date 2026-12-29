import Link from "next/link";
import { ArrowRight } from "lucide-react";
import s from "@/components/admin/admin.module.css";
import { requireUser } from "@/lib/admin/auth";
import { searchAdmin } from "@/lib/admin/search";
import { cx } from "@/lib/utils";

export const metadata = { title: "Search" };

export default async function SearchPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const user = await requireUser();
  const raw = (await searchParams).q;
  const q = (typeof raw === "string" ? raw : "").trim().slice(0, 100);
  const { people, content: hits, near, fixed } = await searchAdmin(q, user.role);
  return (
    <>
      <div className={s.head}><div><h1>Search</h1><p>{!q ? "Type a word in the search box above." : near ? `Nothing matches "${q}" exactly. These come closest.` : `Results for "${fixed ?? q}"`}</p></div></div>
      {people.length > 0 && (
        <section className={s.section}><h2>Enquiries</h2>
          <ul role="list" className={s.items}>{people.map((e) => <li key={e.href} className={cx(s.entry, s.wholeRow)}><div className={s.entryText}><Link href={e.href}>{e.title}</Link><small>{e.note}</small></div></li>)}</ul>
        </section>
      )}
      {hits.length > 0 && (
        <section className={s.section}><h2>Screens and website content</h2>
          <ul role="list" className={s.items}>{hits.map((x) => (
            <li key={x.href} className={cx(s.entry, s.wholeRow)}>
              <div className={s.entryText}><Link href={x.href}>{x.title}</Link><small>{x.note}</small></div>
              <ArrowRight size={16} aria-hidden="true" />
            </li>
          ))}</ul>
        </section>
      )}
      {q && !hits.length && !people.length && <p className={s.panel}>Nothing matches this search.</p>}
    </>
  );
}
