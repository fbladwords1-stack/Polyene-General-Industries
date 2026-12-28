import Link from "next/link";
import { ChevronRight, Download } from "lucide-react";
import { Face, Tabs } from "@/components/admin/Bits";
import { LiveSearch } from "@/components/admin/LiveSearch";
import s from "@/components/admin/admin.module.css";
import { requireUser } from "@/lib/admin/auth";
import { listEnquiries, statusCounts } from "@/lib/admin/enquiries";
import { formatWhen, STATUSES } from "@/lib/admin/status";
import { cx } from "@/lib/utils";

export const metadata = { title: "Quotes and enquiries" };
type Search = Promise<Record<string, string | string[] | undefined>>;

export default async function Enquiries({ searchParams }: { searchParams: Search }) {
  await requireUser("admin");
  const p = await searchParams;
  const one = (k: string) => (typeof p[k] === "string" ? (p[k] as string) : "");
  const f = { q: one("q"), status: one("status"), type: one("type") };
  const page = Math.min(100_000, Math.max(1, Math.trunc(Number(one("page"))) || 1));
  const [{ rows, total, pages }, counts] = await Promise.all([listEnquiries(f, page), statusCounts(f)]);
  const every = Object.values(counts).reduce((a, b) => a + b, 0);
  const tab = (status: string) => { const q = new URLSearchParams(Object.entries({ ...f, status }).filter(([, v]) => v)); return q.size ? `/admin/enquiries/?${q}` : "/admin/enquiries/"; };
  const url = (n: number) => `/admin/enquiries/?${new URLSearchParams({ ...f, page: String(n) })}`;
  return (
    <>
      <div className={s.head}>
        <div><h1>Quotes and enquiries</h1><p>Everything sent through the quote and contact forms.</p></div>
        <a href={`/admin/enquiries/export/?${new URLSearchParams(f)}`} className={s.btn} download><Download size={16} aria-hidden="true" />Download for Excel</a>
      </div>
      <section className={s.box} aria-label="Enquiries">
      <div className={s.bar}><Tabs label="Status" tabs={[{ label: "All", href: tab(""), on: !f.status, n: every }, ...STATUSES.map((x) => ({ label: x.label, href: tab(x.value), on: f.status === x.value, n: counts[x.value] ?? 0 }))]} /></div>
      <LiveSearch className={s.bar} path="/admin/enquiries/" q={f.q} keep={{ status: f.status }} label="Search enquiries" placeholder="Name, company, product or city">
        <select name="type" defaultValue={f.type} aria-label="Type" className={cx(s.input, s.pick)}><option value="">Quotes and contact</option><option value="quote">Quote requests</option><option value="contact">Contact form</option></select>
        <span className={s.total} role="status">{total} {total === 1 ? "enquiry" : "enquiries"}</span>
      </LiveSearch>
      {rows.length ? (
        <table className={s.table}>
          <thead><tr><th>From</th><th>Asked for</th><th>Received</th><th>Status</th><th><span className="visually-hidden">Open</span></th></tr></thead>
          <tbody>
            {rows.map((e) => (
              <tr key={e.id}>
                <td><div className={s.withPhoto}><Face name={e.name} soft /><div><Link href={`/admin/enquiries/${e.id}/`}>{e.name}</Link><small>{[e.company, e.city].filter(Boolean).join(", ")}</small></div></div></td>
                <td>{e.product ?? "Contact form"}<small>{e.quantity}</small></td>
                <td className={s.tight}>{formatWhen(e.created_at)}</td>
                <td className={s.tight}><span className={s.tag} data-s={e.status}>{STATUSES.find((x) => x.value === e.status)?.label}</span></td>
                <td className={s.tight}><Link href={`/admin/enquiries/${e.id}/`} className={cx(s.btn, s.icon)} aria-label={`Open the enquiry from ${e.name}`} data-tip="Open"><ChevronRight size={16} aria-hidden="true" /></Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : <p className={s.none}>{f.q || f.status || f.type ? "Nothing matches this search." : "No enquiries yet. New quote requests will show here."}</p>}
      </section>
      {pages > 1 && (
        <nav className={s.row} aria-label="Pages">
          {page > 1 && <Link href={url(page - 1)} className={s.btn}>Newer</Link>}
          <span>Page {page} of {pages}</span>
          {page < pages && <Link href={url(page + 1)} className={s.btn}>Older</Link>}
        </nav>
      )}
    </>
  );
}
