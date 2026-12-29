import Link from "next/link";
import { ArrowRight, ArrowUpRight, ClipboardCheck, ExternalLink, FileText, Inbox, Package, Plus } from "lucide-react";
import { Face } from "@/components/admin/Bits";
import { Overview } from "@/components/admin/Overview";
import s from "@/components/admin/admin.module.css";
import d from "@/components/admin/Dashboard.module.css";
import { requireUser } from "@/lib/admin/auth";
import { allItems, itemPhoto, itemTitle, listRevisions } from "@/lib/admin/content";
import { enquiryCounts, enquiryTrends, listEnquiries } from "@/lib/admin/enquiries";
import { collectionDef, getPath } from "@/lib/admin/schema";
import { formatDay, formatWhen, STATUSES } from "@/lib/admin/status";
import { cx } from "@/lib/utils";

/** What each step of a request means for the team. */
const STEPS = { new: "Waiting for a reply", contacted: "You are talking", quoted: "Price sent", ordered: "Became an order" } as const;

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
  const drafts = content.filter((x) => isOff(x) || x.item.pending);
  const live = (...keys: string[]) => content.filter((x) => keys.includes(x.key) && !isOff(x));
  const photoOf = (name: string | null) => { const p = content.find((x) => x.key === "products" && x.item.name === name); return p && (getPath(p.item, "images.0.src") as string | undefined); };
  const fresh = counts?.new ?? 0;
  const gapHref = (g: (typeof gaps)[number]) => (g.key === "settings" ? "/admin/content/settings/" : `/admin/content/${g.key}/${g.index}/`);

  // One photo for each product category. They share a wall and a floor, so side by side they make one scene.
  const products = live("products");
  const shelf = live("lines").map(({ item }) => {
    const mine = products.filter((p) => p.item.line === item.slug);
    return { slug: String(item.slug), name: itemTitle(item), photo: mine.map((p) => itemPhoto(p.item)).find((x) => x?.startsWith("/images/products/")) ?? itemPhoto(item) ?? mine.map((p) => itemPhoto(p.item)).find(Boolean) };
  });
  const [pages, news, industries, clients, awards, faqs] = ["pages", "news", "industries", "clients", "awards", "faqs"].map((k) => live(k));
  const pageCount = live("site", "pages", "legal").filter((x) => !["menu", "talk", "search"].includes(String(x.item.slug))).length;
  const parts = [
    { key: "pages", label: "Pages", n: pageCount, list: pages, photo: "/images/about-hero.avif" },
    { key: "news", label: "News and events", n: news.length, list: news },
    { key: "industries", label: "Industries", n: industries.length, list: industries },
    { key: "clients", label: "Clients", n: clients.length, list: clients, photo: "/images/news/plex-mumbai-2024.jpg" },
    { key: "awards", label: "Awards", n: awards.length, list: awards, photo: "/images/about/letters/idm-2007-certificate.jpg" },
    { key: "faqs", label: "FAQs", n: faqs.length, list: faqs, photo: "/images/products/100-l-barrel.jpg" },
  ].map(({ list, ...p }) => { const shown = list.find((x) => itemPhoto(x.item)) ?? list[0]; return { ...p, photo: (shown && itemPhoto(shown.item)) ?? p.photo, text: shown ? itemTitle(shown.item) : "Add the first one" }; });
  const most = trends?.products[0]?.n ?? 1;
  const done = content.length - gaps.length;
  const busy = trends?.weeks.some((w) => w.n > 0);

  const gapRow = (g: (typeof gaps)[number]) => <li key={`${g.key}${g.index}`}><Link href={gapHref(g)}>{g.key === "settings" ? "Phone and email" : itemTitle(g.item)}</Link><small>{collectionDef(g.key)?.label}</small></li>;

  const todo = (
    <section className={d.box}>
      <div className={d.head}><h2>Next steps</h2></div>
      <div className={d.jobs}>
        {fresh > 0 && <Link href="/admin/enquiries/?status=new" className={d.job} data-hot><strong>Reply to {count(fresh, "customer")}</strong><span>They sent a request and wait for an answer.</span><ArrowUpRight size={18} aria-hidden="true" /></Link>}
        {drafts.length > 0 && <Link href="/admin/drafts/" className={d.job}><strong>Finish {count(drafts.length, "draft")}</strong><span>Saved, but not on the website yet.</span><ArrowUpRight size={18} aria-hidden="true" /></Link>}
        {gaps.length > 0 && (
          <div className={d.job}>
            <strong>Add {count(gaps.length, "missing detail")}</strong>
            <span>{done} of {content.length} texts are complete.</span>
            <i className={d.ticks} style={{ "--done": `${(done / content.length) * 100}%` } as React.CSSProperties} aria-hidden="true" />
            <ul role="list" className={d.gaps}>{gaps.slice(0, 3).map(gapRow)}</ul>
            {gaps.length > 3 && (
              <details className={d.rest}>
                <summary><span>Show all {gaps.length}</span><span>Show fewer</span></summary>
                <ul role="list" className={d.gaps}>{gaps.slice(3).map(gapRow)}</ul>
              </details>
            )}
          </div>
        )}
        {!fresh && !drafts.length && !gaps.length && <div className={d.none}><ClipboardCheck size={22} strokeWidth={1.7} aria-hidden="true" /><p><strong>All done</strong>Nothing is waiting for you.</p></div>}
      </div>
    </section>
  );

  const history = (
    <section className={d.box}>
      <div className={d.head}><h2>Latest changes</h2><Link href="/admin/history/" className={d.more}>History<ArrowRight size={16} aria-hidden="true" /></Link></div>
      {changes.length ? (
        <ol role="list" className={d.log}>{changes.map((c) => <li key={c.id}>{c.summary}<small>{c.author}, {formatWhen(c.at)}</small></li>)}</ol>
      ) : <p className={d.quiet}>Every edit is listed here, and you can undo it from History.</p>}
    </section>
  );

  const site = (
    <section className={d.box}>
      <div className={d.head}><h2>On the website now</h2><a href="/" target="_blank" className={d.more}>Open website<ExternalLink size={15} aria-hidden="true" /></a></div>
      <ul role="list" className={d.site}>
        {parts.map(({ key, label, n, photo, text }) => (
          <li key={key}>
            <Link href={`/admin/content/${key}/`}>
              {photo ? <img src={sized(photo, 240, 180)} alt="" loading="lazy" /> : <i className={d.icon}><FileText size={21} strokeWidth={1.6} aria-hidden="true" /></i>}
              <span><strong>{label}</strong><small>{text}</small></span>
              <b>{n}</b>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );

  return (
    <div className={d.page}>
      <div className={d.first}>
        <header className={d.scene}>
          <div className={d.hello}>
            <div>
              <h1>{greeting(new Date())}, {user.name}</h1>
              <p>{today.format(new Date())}</p>
            </div>
            <div className={d.acts}>
              <Link href="/admin/content/products/" className={s.btn}>All {count(products.length, "product")}</Link>
              <Link href="/admin/content/products/new/" className={cx(s.btn, d.go)}><Plus size={17} aria-hidden="true" />Add product</Link>
            </div>
          </div>
          <nav aria-label="Product categories">
            <ul role="list" className={d.shelf}>
              {shelf.map((l) => (
                <li key={l.slug}>
                  <Link href={`/admin/content/products/?category=${l.slug}`}>
                    <span className={d.label}><span>{l.name}</span></span>
                    <span className={d.photo}>{l.photo ? <img src={sized(l.photo, 640, 480)} alt="" /> : <Package size={28} aria-hidden="true" />}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        {counts && (
          <ol role="list" className={d.steps} aria-label="Customer requests by step">
            {STATUSES.slice(0, 4).map((x) => (
              <li key={x.value}>
                <Link href={`/admin/enquiries/?status=${x.value}`} data-step={x.value} data-hot={(x.value === "new" && fresh > 0) || undefined}>
                  <strong>{counts[x.value] ?? 0}</strong>
                  <span>{x.label}<small>{STEPS[x.value as keyof typeof STEPS]}</small></span>
                </Link>
              </li>
            ))}
          </ol>
        )}
      </div>

      <div className={d.two}>
        {counts && latest ? (
          <section className={d.box}>
            <div className={d.head}><h2>Customer requests</h2><Link href="/admin/enquiries/" className={d.more}>See all<ArrowRight size={16} aria-hidden="true" /></Link></div>
            {latest.rows.length ? (
              <table className={d.asks}>
                <thead><tr><th scope="col">Customer</th><th scope="col">Product</th><th scope="col">Received</th><th scope="col">Step</th></tr></thead>
                <tbody>
                  {latest.rows.slice(0, 5).map((e) => (
                    <tr key={e.id}>
                      <td><Link href={`/admin/enquiries/${e.id}/`}>{photoOf(e.product) ? <img src={sized(photoOf(e.product), 160, 160)} alt="" loading="lazy" /> : <Face name={e.name} soft />}<span><strong>{e.name}</strong><small>{[e.company, e.city].filter(Boolean).join(", ")}</small></span></Link></td>
                      <td>{e.product ?? "Contact form"}{e.quantity && <small>Quantity {e.quantity}</small>}</td>
                      <td>{formatDay(e.created_at)}</td>
                      <td><span className={s.tag} data-s={e.status}>{STATUSES.find((y) => y.value === e.status)?.label}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className={d.none}>
                <i className={d.icon}><Inbox size={22} strokeWidth={1.7} aria-hidden="true" /></i>
                <p><strong>No requests yet</strong>When a customer fills in the quote form, it shows up here first.</p>
                <a href="/request-a-quote/" target="_blank" className={s.btn}><ExternalLink size={16} aria-hidden="true" />Open the quote form</a>
              </div>
            )}
          </section>
        ) : site}
        {todo}
      </div>

      {trends && busy && (
        <div className={d.two}>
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

      {counts ? <div className={d.two}>{site}{history}</div> : history}
    </div>
  );
}
