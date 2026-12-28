import Link from "next/link";
import { ArrowRight, Award, BadgeCheck, Building2, CalendarDays, ChevronRight, CircleHelp, Clock, Download, Factory, FilePenLine, FileText, Inbox, Newspaper, Package, Plus, SquarePen, type LucideIcon } from "lucide-react";
import { Face } from "@/components/admin/Bits";
import { Overview } from "@/components/admin/Overview";
import s from "@/components/admin/admin.module.css";
import { requireUser } from "@/lib/admin/auth";
import { allItems, itemTitle, listRevisions } from "@/lib/admin/content";
import { enquiryCounts, enquiryTrends, listEnquiries } from "@/lib/admin/enquiries";
import { collectionDef, getPath } from "@/lib/admin/schema";
import { formatDay, formatWhen, STATUSES } from "@/lib/admin/status";
import { cx } from "@/lib/utils";

export const metadata = { title: "Dashboard" };
const today = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });
const TICKS = 32;

/** A number with its share of the whole, drawn as small ticks. */
function Stat({ href, icon: Icon, label, n, of, note }: { href: string; icon: LucideIcon; label: string; n: number; of: number; note: string }) {
  const lit = of ? Math.max(n ? 1 : 0, Math.round((n / of) * TICKS)) : 0;
  return (
    <Link href={href} className={s.stat}>
      <span className={s.statTop}><i className={s.tileSmall}><Icon size={18} strokeWidth={1.8} aria-hidden="true" /></i>{label}<ChevronRight size={16} aria-hidden="true" /></span>
      <span className={s.statBody}><strong>{n}</strong><span>{note}</span></span>
      <svg className={s.ticks} viewBox={`0 0 ${TICKS * 4 - 1.6} 12`} preserveAspectRatio="none" aria-hidden="true">{Array.from({ length: TICKS }, (_, i) => <rect key={i} x={i * 4} width="2.4" height="12" data-on={i < lit || undefined} />)}</svg>
    </Link>
  );
}

export default async function Dashboard() {
  const user = await requireUser();
  const admin = user.role === "admin";
  const [content, changes, counts, trends, latest] = await Promise.all([allItems(), listRevisions(5), admin ? enquiryCounts() : null, admin ? enquiryTrends() : null, admin ? listEnquiries({}, 1) : null]);
  const isOff = (x: (typeof content)[number]) => x.item.hidden === true || x.item.status === "hidden";
  const gaps = content.filter((x) => JSON.stringify(x.item).includes("[CLIENT TO"));
  const drafts = content.filter(isOff);
  const live = (...keys: string[]) => content.filter((x) => keys.includes(x.key) && !isOff(x)).length;
  const photoOf = (name: string | null) => { const p = content.find((x) => x.key === "products" && x.item.name === name); return p && (getPath(p.item, "images.0.src") as string | undefined); };
  const total = Object.values(counts ?? {}).reduce((a, b) => a + b, 0);
  const fresh = counts?.new ?? 0;
  const tiles = [
    { key: "products", icon: Package, label: "products", note: `${live("lines")} categories`, n: live("products") },
    { key: "pages", icon: FileText, label: "pages", note: "section by section", n: live("site", "pages", "legal") },
    { key: "news", icon: Newspaper, label: "news items", note: "newest first", n: live("news") },
    { key: "industries", icon: Factory, label: "industries", note: "with photos", n: live("industries") },
    { key: "clients", icon: Building2, label: "clients", note: "names and logos", n: live("clients") },
    { key: "awards", icon: Award, label: "awards", note: "recognition", n: live("awards") },
    { key: "faqs", icon: CircleHelp, label: "questions", note: "FAQs", n: live("faqs") },
    { key: "downloads", icon: Download, label: "downloads", note: `${content.filter((x) => x.key === "downloads" && getPath(x.item, "file")).length} with a file`, n: live("downloads") },
  ];
  const most = trends?.products[0]?.n ?? 1;
  const gapHref = (g: (typeof gaps)[number]) => (g.key === "settings" ? "/admin/content/settings/" : `/admin/content/${g.key}/${g.index}/`);

  return (
    <>
      <div className={s.head}>
        <div><h1>Welcome back, {user.name}</h1><p>{admin ? "Your website and customer requests in one place." : "Everything on the website in one place."}</p></div>
        <div className={s.row}><span className={s.date}><CalendarDays size={16} aria-hidden="true" />{today.format(new Date())}</span><Link href="/admin/content/products/new/" className={cx(s.btn, s.primary)}><Plus size={16} aria-hidden="true" />Add product</Link></div>
      </div>

      {counts && (
        <div className={s.stats}>
          <Stat href="/admin/enquiries/?status=new" icon={Inbox} label="New requests" n={fresh} of={total} note="waiting for a reply" />
          <Stat href="/admin/enquiries/?status=quoted" icon={BadgeCheck} label="Quoted" n={counts.quoted ?? 0} of={total} note="waiting for an order" />
          <Stat href="/admin/content/products/" icon={Package} label="Products" n={live("products")} of={content.filter((x) => x.key === "products").length} note="on the website" />
          <Stat href="/admin/drafts/" icon={FilePenLine} label="Drafts" n={drafts.length} of={content.length} note="not on the website" />
        </div>
      )}

      {trends && (
        <div className={cx(s.cols, s.even)}>
          <Overview days={trends.days} weeks={trends.weeks} />
          <section className={s.panel}>
            <div className={s.panelHead}><h2>Most requested</h2><span className={s.muted}>90 days</span></div>
            {trends.products.length ? (
              <ol role="list" className={s.wanted}>
                {trends.products.map((p) => {
                  const src = photoOf(p.product);
                  return (
                    <li key={p.product}>
                      {src ? <img src={src} alt="" loading="lazy" /> : <i className={s.tileSmall}><Package size={18} aria-hidden="true" /></i>}
                      <div><p><span>{p.product}</span><strong>{p.n}</strong></p><svg height="6" width="100%" aria-hidden="true"><rect width="100%" height="6" rx="3" /><rect width={`${(p.n / most) * 100}%`} height="6" rx="3" /></svg></div>
                    </li>
                  );
                })}
              </ol>
            ) : <p className={s.empty}>This fills in as quote requests arrive.</p>}
          </section>
        </div>
      )}

      <div className={cx(s.cols, s.even)}>
        <section className={s.panel}>
          <div className={s.panelHead}><h2>Website content</h2><Link href="/admin/content/pages/" className={s.more}>Edit pages<ArrowRight size={15} aria-hidden="true" /></Link></div>
          <div className={s.found}>
            {tiles.map(({ key, icon: Icon, label, note, n }) => (
              <Link key={key} href={`/admin/content/${key}/`}><i><Icon size={19} strokeWidth={1.8} aria-hidden="true" /></i><strong>{n} {label}</strong><span>{note}</span></Link>
            ))}
          </div>
        </section>
        <section className={s.panel}>
          <div className={s.panelHead}><h2>Next steps</h2></div>
          <div className={s.todo}>
            {fresh > 0 && (
              <Link href="/admin/enquiries/?status=new" className={cx(s.step, s.first)}>
                <span className={s.stepTop}>Reply to customers<b>Do first</b></span>
                <span>They sent a request and wait for an answer.</span>
                <span className={s.stepTags}><i><Inbox size={14} aria-hidden="true" />{fresh} waiting</i></span>
              </Link>
            )}
            {drafts.length > 0 && (
              <Link href="/admin/drafts/" className={s.step}>
                <span className={s.stepTop}>Finish your drafts</span>
                <span className={s.muted}>They are not on the website yet.</span>
                <span className={s.stepTags}><i><FilePenLine size={14} aria-hidden="true" />{drafts.length} {drafts.length === 1 ? "draft" : "drafts"}</i></span>
              </Link>
            )}
            {gaps.length > 0 && (
              <details className={s.step}>
                <summary><span className={s.stepTop}>Add the missing details<ChevronRight size={16} aria-hidden="true" /></span>
                  <span className={s.muted}>Texts that still wait for facts from Polyene.</span>
                  <span className={s.stepTags}><i><SquarePen size={14} aria-hidden="true" />{gaps.length} {gaps.length === 1 ? "item" : "items"}</i></span></summary>
                <ul role="list" className={s.plain}>{gaps.map((g) => <li key={`${g.key}${g.index}`}><Link href={gapHref(g)}>{g.key === "settings" ? "Phone and email" : itemTitle(g.item)}</Link><span className={s.muted}>{collectionDef(g.key)?.label}</span></li>)}</ul>
              </details>
            )}
            {!fresh && !drafts.length && !gaps.length && <p className={s.empty}>Nothing is waiting.</p>}
          </div>
        </section>
      </div>

      <div className={cx(s.cols, s.even, !latest && s.swap)}>
        {latest && (
          <section className={s.panel}>
            <div className={s.panelHead}><h2>Latest requests</h2><Link href="/admin/enquiries/" className={s.more}>See all<ArrowRight size={15} aria-hidden="true" /></Link></div>
            {latest.rows.length ? (
              <table className={cx(s.table, s.inPanel)}>
                <thead><tr><th>From</th><th>Asked for</th><th>Received</th><th>Status</th></tr></thead>
                <tbody>
                  {latest.rows.slice(0, 5).map((e) => (
                    <tr key={e.id}>
                      <td><div className={s.withPhoto}><Face name={e.name} soft /><div><Link href={`/admin/enquiries/${e.id}/`}>{e.name}</Link><small>{[e.company, e.city].filter(Boolean).join(", ")}</small></div></div></td>
                      <td>{e.product ?? "Contact form"}<small>{e.quantity}</small></td>
                      <td className={cx(s.tight, s.quiet)}><span className={s.time}><Clock size={14} aria-hidden="true" />{formatDay(e.created_at)}</span></td>
                      <td className={s.tight}><span className={s.tag} data-s={e.status}>{STATUSES.find((x) => x.value === e.status)?.label}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : <p className={s.empty}>New quote requests will show here.</p>}
          </section>
        )}
        <section className={s.panel}>
          <div className={s.panelHead}><h2>Latest changes</h2><Link href="/admin/history/" className={s.more}>History<ArrowRight size={15} aria-hidden="true" /></Link></div>
          {changes.length ? (
            <ol role="list" className={s.trail}>{changes.map((c) => <li key={c.id}>{c.summary}<small>{c.author}, {formatWhen(c.at)}</small></li>)}</ol>
          ) : <p className={s.empty}>No changes yet.</p>}
        </section>
      </div>
    </>
  );
}
