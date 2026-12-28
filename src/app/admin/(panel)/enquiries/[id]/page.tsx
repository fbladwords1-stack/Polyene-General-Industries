import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ActionForm } from "@/components/admin/ActionForm";
import s from "@/components/admin/admin.module.css";
import { requireUser } from "@/lib/admin/auth";
import { getEnquiry } from "@/lib/admin/enquiries";
import { formatWhen, STATUSES } from "@/lib/admin/status";
import { addNote, deleteEnquiry, setStatus } from "../../../actions";

export const metadata = { title: "Enquiry" };

export default async function EnquiryPage({ params }: { params: Promise<{ id: string }> }) {
  await requireUser("admin");
  const { id } = await params;
  const e = /^\d{1,9}$/.test(id) ? await getEnquiry(Number(id)) : null;
  if (!e) notFound();
  const subject = encodeURIComponent(e.product ? `Your quote request: ${e.product}` : "Your enquiry to Polyene");
  const facts: [string, React.ReactNode][] = [
    ["Product", e.product], ["Quantity", e.quantity], ["City", e.city], ["Company", e.company],
    ["Phone", <a key="p" href={`tel:${e.phone.replace(/[^+\d]/g, "")}`}>{e.phone}</a>],
    ["Email", <a key="e" href={`mailto:${e.email}?subject=${subject}`}>{e.email}</a>], ["Message", e.message],
  ];
  return (
    <>
      <div>
        <Link href="/admin/enquiries/" className={s.back}><ArrowLeft size={16} aria-hidden="true" />All enquiries</Link>
        <div className={s.head}><div><h1>{e.name}</h1><p>{e.type === "quote" ? "Quote request" : "Contact form"} no. {e.id}, {formatWhen(e.created_at)}</p></div></div>
      </div>
      <div className={s.cols}>
        <div className={s.stack}>
          <section className={s.panel}>
            <h2>Details</h2>
            <dl className={s.facts}>{facts.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <div className={s.row}><a href={`mailto:${e.email}?subject=${subject}`} className={s.btn}>Reply by email</a><a href={`tel:${e.phone.replace(/[^+\d]/g, "")}`} className={s.btn}>Call</a></div>
          </section>
          <section className={s.panel}>
            <h2>Team notes</h2>
            {e.notes.length ? <ul role="list" className={s.facts}>{e.notes.map((n) => <li key={n.id} className={s.item}><p>{n.body}</p><p className={s.muted}>{n.author}, {formatWhen(n.at)}</p></li>)}</ul> : <p className={s.muted}>Only the team sees these notes.</p>}
            <ActionForm key={e.notes.length} action={addNote} hidden={{ id: e.id }} submit="Add note"><div className={s.field}><label htmlFor="note">New note</label><textarea id="note" name="note" className={s.input} required maxLength={3000} /></div></ActionForm>
          </section>
        </div>
        <div className={s.stack}>
          <section className={s.panel}>
            <h2>Status</h2>
            <ActionForm action={setStatus} hidden={{ id: e.id }} submit="Save status" tone="primary"><select key={e.status} name="status" defaultValue={e.status} aria-label="Status" className={s.input}>{STATUSES.map((x) => <option key={x.value} value={x.value}>{x.label}</option>)}</select></ActionForm>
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
