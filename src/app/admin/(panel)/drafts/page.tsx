import Link from "next/link";
import { Eye, FileText } from "lucide-react";
import { State } from "@/components/admin/Bits";
import { ActionForm } from "@/components/admin/ActionForm";
import { Photo } from "@/components/admin/Photo";
import s from "@/components/admin/admin.module.css";
import { requireUser } from "@/lib/admin/auth";
import { allItems, fingerprint, itemPhoto, itemTitle } from "@/lib/admin/content";
import { collectionDef } from "@/lib/admin/schema";
import { viewsFor } from "@/lib/admin/views";
import { cx } from "@/lib/utils";
import { settlePending, toggleDraft } from "../../actions";

export const metadata = { title: "Drafts" };

/** Every draft, and every change saved for later, in one place. */
export default async function DraftsPage() {
  const [, all] = await Promise.all([requireUser(), allItems()]);
  const drafts = all.filter(({ item }) => item.hidden === true || item.status === "hidden" || item.pending);
  return (
    <>
      <div className={s.head}><div><h1>Drafts</h1><p>New items and changes that are saved here, but not on the website yet.</p></div></div>
      <section className={s.box} aria-label="Drafts">
        {drafts.length ? (
          <table className={s.table}>
            <thead><tr><th>Draft</th><th>List</th><th>Status</th><th><span className="visually-hidden">Actions</span></th></tr></thead>
            <tbody>
              {drafts.map(({ key, index, item }) => {
                const title = itemTitle(item), href = `/admin/content/${key}/${index}/`;
                const src = itemPhoto(item);
                return (
                  <tr key={`${key}${index}${title}`}>
                    <td><div className={s.withPhoto}>{src ? <Photo src={src} w={64} h={48} className={s.thumb} /> : <span className={cx(s.face, s.soft)}><FileText size={16} aria-hidden="true" /></span>}<Link href={href}>{title}</Link></div></td>
                    <td className={s.quiet}>{collectionDef(key)?.label}</td>
                    <td className={s.tight}><State off={!item.pending} waiting /></td>
                    <td className={s.tight}>
                      <div className={s.actions}>
                        <a href={`/admin/preview/?to=${viewsFor(key, item)[0].path}`} target="_blank" className={cx(s.btn, s.icon)} aria-label={`Preview ${title}`} data-tip="Preview"><Eye size={16} aria-hidden="true" /></a>
                        <ActionForm action={item.pending ? settlePending : toggleDraft} hidden={{ key, index, print: fingerprint(item), title, hide: 0 }} submit="Publish" label={`Publish ${title}`} tone="primary" />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : <p className={s.none}>No drafts. Everything is on the website.</p>}
      </section>
    </>
  );
}
