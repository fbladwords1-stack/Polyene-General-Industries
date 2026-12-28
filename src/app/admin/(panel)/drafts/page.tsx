import Link from "next/link";
import { FileText, Pencil } from "lucide-react";
import { ActionForm } from "@/components/admin/ActionForm";
import s from "@/components/admin/admin.module.css";
import { requireUser } from "@/lib/admin/auth";
import { allItems, fingerprint, itemTitle } from "@/lib/admin/content";
import { collectionDef, getPath } from "@/lib/admin/schema";
import { cx } from "@/lib/utils";
import { toggleDraft } from "../../actions";

export const metadata = { title: "Drafts" };

/** Every draft of every list in one place. */
export default async function DraftsPage() {
  await requireUser();
  const drafts = (await allItems()).filter(({ item }) => item.hidden === true || item.status === "hidden");
  return (
    <>
      <div className={s.head}><div><h1>Drafts</h1><p>Saved here, but not on the website. Publish one to show it again.</p></div></div>
      <section className={s.box} aria-label="Drafts">
        {drafts.length ? (
          <table className={s.table}>
            <thead><tr><th>Draft</th><th>List</th><th><span className="visually-hidden">Actions</span></th></tr></thead>
            <tbody>
              {drafts.map(({ key, index, item }) => {
                const title = itemTitle(item), href = `/admin/content/${key}/${index}/`;
                const src = (getPath(item, "images.0.src") ?? getPath(item, "image.src") ?? getPath(item, "cover.src") ?? getPath(item, "logo.src")) as string | undefined;
                return (
                  <tr key={`${key}${index}${title}`}>
                    <td><div className={s.withPhoto}>{src ? <img src={src} alt="" loading="lazy" className={s.thumb} /> : <span className={cx(s.face, s.soft)}><FileText size={16} aria-hidden="true" /></span>}<Link href={href}>{title}</Link></div></td>
                    <td className={s.quiet}>{collectionDef(key)?.label}</td>
                    <td className={s.tight}>
                      <div className={s.actions}>
                        <Link href={href} className={s.btn} aria-label={`Edit ${title}`}><Pencil size={16} aria-hidden="true" />Edit</Link>
                        <ActionForm action={toggleDraft} hidden={{ key, index, print: fingerprint(item), title, hide: 0 }} submit="Publish" label={`Publish ${title}`} tone="primary" />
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
