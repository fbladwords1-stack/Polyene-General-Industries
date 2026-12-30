import { ActionForm } from "@/components/admin/ActionForm";
import { Face } from "@/components/admin/Bits";
import s from "@/components/admin/admin.module.css";
import { requireUser } from "@/lib/admin/auth";
import { listRevisions } from "@/lib/admin/content";
import { collectionDef } from "@/lib/admin/schema";
import { formatWhen } from "@/lib/admin/status";
import { restore } from "../../actions";

export const metadata = { title: "History" };

export default async function HistoryPage() {
  const [, list] = await Promise.all([requireUser(), listRevisions()]);
  return (
    <>
      <div className={s.head}><div><h1>History</h1><p>Every change to the website content. Undo takes back one change and leaves the rest as it is.</p></div></div>
      {list.length ? (
        <div className={s.box}><table className={s.table}>
          <thead><tr><th>Change</th><th>List</th><th>By</th><th>When</th><th><span className="visually-hidden">Undo</span></th></tr></thead>
          <tbody>{list.map((r) => (
            <tr key={r.id}><td><strong className={s.strong}>{r.summary}</strong></td><td><span className={s.tag}>{collectionDef(r.key)?.label}</span></td><td><div className={s.withPhoto}><Face name={r.author} soft />{r.author}</div></td><td className={s.tight}>{formatWhen(r.at)}</td>
              <td className={s.tight}><ActionForm action={restore} hidden={{ id: r.id }} submit="Undo" confirm="Undo this change?" /></td></tr>
          ))}</tbody>
        </table></div>
      ) : <p className={s.panel}>No changes yet.</p>}
    </>
  );
}
