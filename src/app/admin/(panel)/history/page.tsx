import { ActionForm } from "@/components/admin/ActionForm";
import s from "@/components/admin/admin.module.css";
import { requireUser } from "@/lib/admin/auth";
import { listRevisions } from "@/lib/admin/content";
import { collectionDef } from "@/lib/admin/schema";
import { formatWhen } from "@/lib/admin/status";
import { restore } from "../../actions";

export const metadata = { title: "History" };

export default async function HistoryPage() {
  await requireUser();
  const list = await listRevisions();
  return (
    <>
      <div className={s.head}><div><h1>History</h1><p>Every change to the website content. Going back also undoes later changes in the same list.</p></div></div>
      {list.length ? (
        <table className={s.table}>
          <thead><tr><th>Change</th><th>By</th><th>When</th><th><span className="visually-hidden">Undo</span></th></tr></thead>
          <tbody>{list.map((r) => (
            <tr key={r.id}><td>{r.summary}<small>{collectionDef(r.key)?.label}</small></td><td>{r.author}</td><td className={s.tight}>{formatWhen(r.at)}</td>
              <td className={s.tight}><ActionForm action={restore} hidden={{ id: r.id }} submit="Go back to before this" confirm={`Undo this and later changes to ${collectionDef(r.key)?.label.toLowerCase()}?`} /></td></tr>
          ))}</tbody>
        </table>
      ) : <p className={s.panel}>No changes yet.</p>}
    </>
  );
}
