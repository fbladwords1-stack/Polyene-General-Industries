import Link from "next/link";
import { ArrowRight, ChevronRight, ExternalLink, Package, Plus } from "lucide-react";
import { Face } from "@/components/admin/Bits";
import { Overview } from "@/components/admin/Overview";
import s from "@/components/admin/admin.module.css";
import { requireUser } from "@/lib/admin/auth";
import { allItems, itemPhoto, itemTitle, listRevisions } from "@/lib/admin/content";
import { enquiryCounts, enquiryTrends, listEnquiries } from "@/lib/admin/enquiries";
import { collectionDef, getPath } from "@/lib/admin/schema";
import { formatDay, formatWhen, STATUSES } from "@/lib/admin/status";
import { cx } from "@/lib/utils";

export const metadata = { title: "Dashboard" };
const india = { timeZone: "Asia/Kolkata" } as const;
const today = new Intl.DateTimeFormat("en-IN", { weekday: "long", day: "numeric", month: "long", ...india });
const hour = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hourCycle: "h23", ...india });
const greeting = (now: Date) => { const h = Number(hour.format(now)); return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening"; };
const count = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
/** Photos from the old photo host come in the size asked for. */
const sized = (src: string | undefined, w: number, h: number) => src?.replace(/([?&])w=\d+&h=\d+/, `$1w=${w}&h=${h}`);

export default async function Dashboard() {
  const user = await requireUser();
  const admin = user.role === "admin";
  const [content, changes, counts, trends, latest] = await Promise.all([allItems(), listRevisions(4), admin ? enquiryCounts() : null, admin ? enquiryTrends() : null, admin ? listEnquiries({}, 1) : null]);
  const isOff = (x: (typeof content)[number]) => x.item.hidden === true || x.item.status === "hidden";
  const gaps = content.filter((x) => JSON.stringify(x.item).includes("[CLIENT TO"));
  const drafts = content.filter(isOff);
  const live = (...keys: string[]) => content.filter((x) => keys.includes(x.key) && !isOff(x));
  const photoOf = (name: string | null) => { const p = content.find((x) => x.key === "products" && x.item.name === name); return p && (getPath(p.item, "images.0.src") as string | undefined); };
  const fresh = counts?.new ?? 0;
  const gapHref = (g: (typeof gaps)[number]) => (g.key === "settings" ? "/admin/content/settings/" : `/admin/content/${g.key}/${g.index}/`);

  // One photo for each product category. Side by side they make one long shelf.
  const products = live("products");
  const shelf = live("lines").map(({ item }) => {
    const mine = products.filter((p) => p.item.line === item.slug);
    return { slug: String(item.slug), name: itemTitle(item), n: mine.length, photo: mine.map((p) => itemPhoto(p.item)).find((x) => x?.startsWith("/images/products/")) ?? itemPhoto(item) ?? mine.map((p) => itemPhoto(p.item)).find(Boolean) };
  });
  const [news, pages, industries, clients, faqs] = ["news", "pages", "industries", "clients", "faqs"].map((k) => live(k));
  const pageCount = live("site", "pages", "legal").length;
  const newest = news[0];
  const names = (list: typeof content, n: number) => list.slice(0, n).map((x) => itemTitle(x.item));
  const most = trends?.products[0]?.n ?? 1;
  const busy = trends?.weeks.some((w) => w.n > 0);

  const history = (
    <section className={s.panel}>
      <div className={s.panelHead}><h2>Latest changes</h2><Link href="/admin/history/" className={s.more}>History<ArrowRight size={15} aria-hidden="true" /></Link></div>
      {changes.length ? (
        <ol role="list" className={s.log}>{changes.map((c) => <li key={c.id}><Face name={c.author} soft /><p>{c.summary}<small>{c.author}, {formatWhen(c.at)}</small></p></li>)}</ol>
      ) : <p className={s.muted}>Every edit is listed here, and you can undo it from History.</p>}
    </section>
  );

  return (
    <>
      <section className={s.shelf} aria-label="Products by category">
        <div className={s.hello}>
          <div>
            <h1>{greeting(new Date())}, {user.name}</h1>
            <p>{today.format(new Date())}. The website shows {count(products.length, "product")}, {count(pageCount, "page")} and {count(news.length, "news item")}.</p>
          </div>
          <div className={s.row}>
            <Link href="/admin/content/pages/" className={cx(s.btn, s.onNavy)}>Edit pages</Link>
            <Link href="/admin/content/products/new/" className={cx(s.btn, s.amber)}><Plus size={16} aria-hidden="true" />Add product</Link>
          </div>
        </div>
        <ul role="list">
          {shelf.map((l) => (
            <li key={l.slug}>
              <Link href={`/admin/content/products/?category=${l.slug}`}>
                <span className={s.shelfPhoto}>{l.photo ? <img src={sized(l.photo, 480, 480)} alt="" /> : <Package size={28} aria-hidden="true" />}</span>
                <span className={s.shelfName}><strong>{l.name}</strong><span>{count(l.n, "product")}</span></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className={cx(s.cols, s.even)}>
        {counts && latest && (
          <section className={s.panel}>
            <div className={s.panelHead}><h2>Customer requests</h2><Link href="/admin/enquiries/" className={s.more}>See all<ArrowRight size={15} aria-hidden="true" /></Link></div>
            <ol role="list" className={s.stages}>
              {STATUSES.slice(0, 4).map((x) => (
                <li key={x.value}><Link href={`/admin/enquiries/?status=${x.value}`} data-hot={(x.value === "new" && fresh > 0) || undefined}><strong>{counts[x.value] ?? 0}</strong><span>{x.label}</span></Link></li>
              ))}
            </ol>
            {latest.rows.length ? (
              <ul role="list" className={s.asks}>
                {latest.rows.slice(0, 4).map((e) => (
                  <li key={e.id}>
                    {photoOf(e.product) ? <img src={sized(photoOf(e.product), 160, 160)} alt="" loading="lazy" /> : <Face name={e.name} soft />}
                    <p><Link href={`/admin/enquiries/${e.id}/`}>{e.name}</Link><small>{[e.company, e.city].filter(Boolean).join(", ")}</small></p>
                    <p>{e.product ?? "Contact form"}<small>{e.quantity}</small></p>
                    <p className={s.askEnd}><span className={s.tag} data-s={e.status}>{STATUSES.find((y) => y.value === e.status)?.label}</span><small>{formatDay(e.created_at)}</small></p>
                  </li>
                ))}
              </ul>
            ) : (
              <div className={s.quietBox}>
                <p><strong>No requests yet</strong>When a customer fills in the quote form, it shows up here first.</p>
                <a href="/request-a-quote/" target="_blank" className={s.btn}><ExternalLink size={16} aria-hidden="true" />Open the quote form</a>
              </div>
            )}
          </section>
        )}
        <section className={s.panel}>
          <div className={s.panelHead}><h2>To do</h2></div>
          <div className={s.jobs}>
            {fresh > 0 && <Link href="/admin/enquiries/?status=new" className={s.job} data-hot><b>{fresh}</b><span><strong>Reply to customers</strong>They sent a request and wait for an answer.</span><ChevronRight size={17} aria-hidden="true" /></Link>}
            {drafts.length > 0 && <Link href="/admin/drafts/" className={s.job}><b>{drafts.length}</b><span><strong>Finish your drafts</strong>They are not on the website yet.</span><ChevronRight size={17} aria-hidden="true" /></Link>}
            {gaps.length > 0 && (
              <details open>
                <summary className={s.job}><b>{gaps.length}</b><span><strong>Add the missing details</strong>Texts that still wait for facts from Polyene.</span><ChevronRight size={17} aria-hidden="true" /></summary>
                <ul role="list" className={s.plain}>{gaps.map((g) => <li key={`${g.key}${g.index}`}><Link href={gapHref(g)}>{g.key === "settings" ? "Phone and email" : itemTitle(g.item)}</Link><span className={s.muted}>{collectionDef(g.key)?.label}</span></li>)}</ul>
              </details>
            )}
            {!fresh && !drafts.length && !gaps.length && <p className={s.muted}>All done. Nothing is waiting.</p>}
          </div>
        </section>
        {!admin && history}
      </div>

      {trends && busy && (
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

      <section className={s.onSite}>
        <div className={s.panelHead}><h2>On the website now</h2><a href="/" target="_blank" className={s.more}>Open the website<ExternalLink size={15} aria-hidden="true" /></a></div>
        <div className={s.bento}>
          {newest && (
            <Link href="/admin/content/news/" className={s.lead}>
              {itemPhoto(newest.item) && <img src={sized(itemPhoto(newest.item), 1000, 700)} alt="" loading="lazy" />}
              <span className={s.bentoText}><strong>{itemTitle(newest.item)}</strong><span>Newest of {count(news.length, "news item")}</span></span>
            </Link>
          )}
          <Link href="/admin/content/pages/"><img src="/images/hero-skyline.jpg" alt="" loading="lazy" /><span className={s.bentoText}><strong>{count(pageCount, "page")}</strong><span>{names(pages, 2).join(", ")} and more</span></span></Link>
          <Link href="/admin/content/industries/">{industries[0] && itemPhoto(industries[0].item) && <img src={sized(itemPhoto(industries[0].item), 640, 400)} alt="" loading="lazy" />}<span className={s.bentoText}><strong>{count(industries.length, "industry", "industries")}</strong><span>{names(industries, 2).join(", ")} and more</span></span></Link>
          <Link href="/admin/content/clients/" className={s.wordy}><span className={s.big}>{names(clients, 4).map((n) => <span key={n}>{n}</span>)}</span><span className={s.bentoText}><strong>{count(clients.length, "client")}</strong><span>Names and logos</span></span></Link>
          <Link href="/admin/content/faqs/" className={s.wordy}><span className={s.big}>{faqs[0] ? itemTitle(faqs[0].item) : "Add the first question"}</span><span className={s.bentoText}><strong>{count(faqs.length, "question")}</strong><span>Answers for customers</span></span></Link>
        </div>
      </section>

      {admin && history}
    </>
  );
}
