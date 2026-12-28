import Link from "next/link";
import s from "@/components/admin/admin.module.css";
import { requireUser } from "@/lib/admin/auth";
import { listEnquiries } from "@/lib/admin/enquiries";
import { formatWhen, STATUSES } from "@/lib/admin/status";

export const metadata = { title: "Quotes and enquiries" };
type Search = Promise<Record<string, string | string[] | undefined>>;

export default async function Enquiries({ searchParams }: { searchParams: Search }) {
  await requireUser("admin");
  const p = await searchParams;
  const one = (k: string) => (typeof p[k] === "string" ? (p[k] as string) : "");
  const f = { q: one("q"), status: one("status"), type: one("type") };
  const page = Math.min(100_000, Math.max(1, Math.trunc(Number(one("page"))) || 1));
  const { rows, total, pages } = await listEnquiries(f, page);
  const url = (n: number) => `/admin/enquiries/?${new URLSearchParams({ ...f, page: String(n) })}`;
  return (
    <>
      <div className={s.head}>
        <div><h1>Quotes and enquiries</h1><p>{total} {total === 1 ? "enquiry" : "enquiries"}</p></div>
        <a href={`/admin/enquiries/export/?${new URLSearchParams(f)}`} className={s.btn} download>Download for Excel</a>
      </div>
      <form className={s.filters} role="search" key={JSON.stringify(f)}>
        <input name="q" type="search" defaultValue={f.q} placeholder="Name, company, product or city" aria-label="Search enquiries" className={s.input} />
        <select name="status" defaultValue={f.status} aria-label="Status" className={s.input}><option value="">Any status</option>{STATUSES.map((x) => <option key={x.value} value={x.value}>{x.label}</option>)}</select>
        <select name="type" defaultValue={f.type} aria-label="Type" className={s.input}><option value="">Quotes and contact</option><option value="quote">Quote requests</option><option value="contact">Contact form</option></select>
        <button type="submit" className={s.btn}>Search</button>
      </form>
      {rows.length ? (
        <table className={s.table}>
          <thead><tr><th>From</th><th>Asked for</th><th>Received</th><th>Status</th></tr></thead>
          <tbody>
            {rows.map((e) => (
              <tr key={e.id}>
                <td><Link href={`/admin/enquiries/${e.id}/`}>{e.name}</Link><small>{[e.company, e.city].filter(Boolean).join(", ")}</small></td>
                <td>{e.product ?? "Contact form"}<small>{e.quantity}</small></td>
                <td className={s.tight}>{formatWhen(e.created_at)}</td>
                <td className={s.tight}><span className={s.tag} data-s={e.status}>{STATUSES.find((x) => x.value === e.status)?.label}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : <p className={s.panel}>{f.q || f.status || f.type ? "Nothing matches this search." : "No enquiries yet. New quote requests will show here."}</p>}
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
