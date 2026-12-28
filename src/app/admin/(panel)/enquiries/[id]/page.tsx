import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Boxes, Building2, Mail, MapPin, Package, Phone, type LucideIcon } from "lucide-react";
import { ActionForm } from "@/components/admin/ActionForm";
import { Face } from "@/components/admin/Bits";
import s from "@/components/admin/admin.module.css";
import { requireUser } from "@/lib/admin/auth";
import { getEnquiry } from "@/lib/admin/enquiries";
import { formatWhen, STATUSES } from "@/lib/admin/status";
import { cx } from "@/lib/utils";
import { addNote, deleteEnquiry, setStatus } from "../../../actions";

export const metadata = { title: "Enquiry" };

export default async function EnquiryPage({ params }: { params: Promise<{ id: string }> }) {
  await requireUser("admin");
  const { id } = await params;
  const e = /^\d{1,9}$/.test(id) ? await getEnquiry(Number(id)) : null;
  if (!e) notFound();
  const subject = encodeURIComponent(e.product ? `Your quote request: ${e.product}` : "Your enquiry to Polyene");
  const tel = `tel:${e.phone.replace(/[^+\d]/g, "")}`, mail = `mailto:${e.email}?subject=${subject}`;
  const facts: [LucideIcon, string, React.ReactNode][] = [
    [Package, "Product", e.product], [Boxes, "Quantity", e.quantity], [Building2, "Company", e.company], [MapPin, "City", e.city],
    [Phone, "Phone", <a key="p" href={tel}>{e.phone}</a>], [Mail, "Email", <a key="e" href={mail}>{e.email}</a>],
  ];
  return (
    <>
      <div>
        <Link href="/admin/enquiries/" className={s.back}><ArrowLeft size={16} aria-hidden="true" />All enquiries</Link>
        <div className={s.head}>
          <div className={s.withPhoto}><Face name={e.name} /><div><h1>{e.name}</h1><p>{e.type === "quote" ? "Quote request" : "Contact form"} no. {e.id}, {formatWhen(e.created_at)}</p></div></div>
          <div className={s.row}><a href={tel} className={s.btn}><Phone size={16} aria-hidden="true" />Call</a><a href={mail} className={cx(s.btn, s.primary)}><Mail size={16} aria-hidden="true" />Reply by email</a></div>
        </div>
      </div>
      <div className={s.cols}>
        <div className={s.stack}>
          <section className={s.panel}>
            <h2>Details</h2>
            <dl className={s.tiles}>{facts.filter(([, , v]) => v).map(([Icon, k, v]) => <div key={k}><Icon size={17} aria-hidden="true" /><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            {e.message && <div className={s.message}><h3>Message</h3><p>{e.message}</p></div>}
          </section>
          <section className={s.panel}>
            <h2>Team notes</h2>
            {e.notes.length ? <ol role="list" className={s.trail}>{e.notes.map((n) => <li key={n.id}>{n.body}<small>{n.author}, {formatWhen(n.at)}</small></li>)}</ol> : <p className={s.muted}>Only the team sees these notes.</p>}
            <ActionForm key={e.notes.length} action={addNote} hidden={{ id: e.id }} submit="Add note"><div className={s.field}><label htmlFor="note">New note</label><textarea id="note" name="note" className={s.input} required maxLength={3000} /></div></ActionForm>
          </section>
        </div>
        <div className={s.stack}>
          <section className={s.panel}>
            <h2>Status</h2>
            <ActionForm key={e.status} action={setStatus} hidden={{ id: e.id }} submit="Save status" tone="primary">
              <fieldset className={s.steps}><legend className="visually-hidden">Status</legend>{STATUSES.map((x) => <label key={x.value}><input type="radio" name="status" value={x.value} defaultChecked={x.value === e.status} />{x.label}</label>)}</fieldset>
            </ActionForm>
          </section>
          <section className={s.panel}>
            <h2>Delete</h2>
            <p className={s.muted}>For spam or when a customer asks. This cannot be undone.</p>
            <ActionForm action={deleteEnquiry} hidden={{ id: e.id }} submit="Delete enquiry" tone="danger" confirm="Delete this enquiry for good?" />
          </section>
        </div>
      </div>
    </>
  );
}
