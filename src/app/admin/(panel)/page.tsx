import Link from "next/link";
import s from "@/components/admin/admin.module.css";
import { requireUser } from "@/lib/admin/auth";
import { listRevisions, openPlaceholders } from "@/lib/admin/content";
import { enquiryStats, listEnquiries } from "@/lib/admin/enquiries";
import { collectionDef } from "@/lib/admin/schema";
import { formatWhen, STATUSES } from "@/lib/admin/status";

export const metadata = { title: "Dashboard" };

export default async function Dashboard() {
  const user = await requireUser();
  const admin = user.role === "admin";
  const [gaps, changes, stats, latest] = await Promise.all([
    openPlaceholders(), listRevisions(6), admin ? enquiryStats() : null, admin ? listEnquiries({}, 1) : null,
  ]);
  return (
    <>
      <div className={s.head}><div><h1>Hello, {user.name}</h1><p>What is happening on the Polyene website.</p></div><div className={s.row}><Link href="/admin/content/pages/" className={`${s.btn} ${s.primary}`}>Edit pages</Link><Link href="/admin/content/products/" className={s.btn}>Edit products</Link><a href="/" target="_blank" className={s.btn}>View website</a></div></div>
      {stats && (
        <div className={s.stats}>
          <Link href="/admin/enquiries/?status=new" className={s.stat}><strong>{stats.fresh}</strong>New, not answered</Link>
          <div className={s.stat}><strong>{stats.open}</strong>Contacted or quoted</div>
          <div className={s.stat}><strong>{stats.week}</strong>In the last 7 days</div>
          <div className={s.stat}><strong>{stats.month}</strong>In the last 30 days</div>
        </div>
      )}
      <div className={s.cols}>
        <div className={s.stack}>
          {latest && (
            <section className={s.panel}>
              <div className={s.head}><h2>Latest enquiries</h2><Link href="/admin/enquiries/">See all</Link></div>
              {latest.rows.length ? (
                <ul role="list" className={s.plain}>
                  {latest.rows.slice(0, 6).map((e) => (
                    <li key={e.id}>
                      <span><Link href={`/admin/enquiries/${e.id}/`}>{e.name}</Link><br /><span className={s.muted}>{e.product ?? "Contact form"}, {formatWhen(e.created_at)}</span></span>
                      <span><span className={s.tag} data-s={e.status}>{STATUSES.find((x) => x.value === e.status)?.label}</span></span>
                    </li>
                  ))}
                </ul>
              ) : <p className={s.muted}>No enquiries yet. New quote requests will show here.</p>}
            </section>
          )}
          <section className={s.panel}>
            <h2>Content still to complete ({gaps.length})</h2>
            {gaps.length ? (
              <ul role="list" className={s.plain}>
                {gaps.map((g) => (
                  <li key={`${g.key}${g.index}`}><Link href={g.key === "settings" ? "/admin/content/settings/" : `/admin/content/${g.key}/${g.index}/`}>{g.key === "settings" ? "Phone and email" : g.title}</Link><span className={s.muted}>{collectionDef(g.key)?.label}</span></li>
                ))}
              </ul>
            ) : <p className={s.muted}>Nothing is waiting for the client.</p>}
          </section>
        </div>
        <div className={s.stack}>
          {stats && (
            <section className={s.panel}>
              <h2>Most requested, last 90 days</h2>
              {stats.products.length ? <ul role="list" className={s.plain}>{stats.products.map((p) => <li key={p.product}><span>{p.product}</span><strong>{p.n}</strong></li>)}</ul> : <p className={s.muted}>This fills in as quote requests arrive.</p>}
            </section>
          )}
          <section className={s.panel}>
            <div className={s.head}><h2>Latest changes</h2><Link href="/admin/history/">History</Link></div>
            {changes.length ? <ul role="list" className={s.plain}>{changes.map((c) => <li key={c.id}><span>{c.summary}<br /><span className={s.muted}>{c.author}, {formatWhen(c.at)}</span></span></li>)}</ul> : <p className={s.muted}>No changes yet.</p>}
          </section>
        </div>
      </div>
    </>
  );
}
