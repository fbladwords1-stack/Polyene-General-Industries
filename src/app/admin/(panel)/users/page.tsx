import { ActionForm } from "@/components/admin/ActionForm";
import { Face } from "@/components/admin/Bits";
import { PasswordInput } from "@/components/admin/PasswordInput";
import s from "@/components/admin/admin.module.css";
import { requireUser, type User } from "@/lib/admin/auth";
import { formatWhen } from "@/lib/admin/status";
import { query } from "@/lib/db";
import { addUser, removeUser, resetPassword } from "../../actions";

export const metadata = { title: "Team accounts" };

export default async function UsersPage() {
  const me = await requireUser("admin");
  const users = await query<User & { last_login: Date | null }>("SELECT id, name, email, role, last_login FROM polyene.users ORDER BY id");
  return (
    <>
      <div className={s.head}><div><h1>Team accounts</h1><p>Admins can do everything. Editors can change website content but cannot see enquiries or accounts.</p></div></div>
      <div className={s.cols}>
        <div className={s.stack}>
          {users.map((u) => (
            <section key={u.id} className={s.panel}>
              <div className={s.head}><div className={s.withPhoto}><Face name={u.name} /><div><h2>{u.name}{u.id === me.id && " (you)"}</h2><p>{u.email}</p></div></div><span className={s.tag} data-s={u.role === "admin" ? "contacted" : undefined}>{u.role === "admin" ? "Admin" : "Editor"}</span></div>
              <p className={s.muted}>{u.last_login ? `Last signed in ${formatWhen(u.last_login)}` : "Has not signed in yet"}</p>
              {u.id !== me.id && (
                <div className={s.userTools}>
                  <details className={s.rest}><summary>Set a new password</summary><ActionForm action={resetPassword} hidden={{ id: u.id }} submit="Save new password"><div className={s.field}><label htmlFor={`p${u.id}`}>New password</label><PasswordInput id={`p${u.id}`} name="password" autoComplete="new-password" minLength={8} required /></div></ActionForm></details>
                  <ActionForm action={removeUser} hidden={{ id: u.id }} submit="Remove account" tone="danger" confirm={`Remove ${u.name}?`} />
                </div>
              )}
            </section>
          ))}
        </div>
        <section className={s.panel}>
          <h2>Add someone</h2>
          <ActionForm key={users.length} action={addUser} submit="Add account" tone="primary">
            <div className={s.field}><label htmlFor="name">Name</label><input id="name" name="name" required className={s.input} autoComplete="off" /></div>
            <div className={s.field}><label htmlFor="email">Email</label><input id="email" name="email" type="email" required className={s.input} autoComplete="off" /></div>
            <div className={s.field}><label htmlFor="role">Can do</label><select id="role" name="role" className={s.input}><option value="editor">Editor: website content only</option><option value="admin">Admin: everything</option></select></div>
            <div className={s.field}><label htmlFor="password">First password</label><PasswordInput id="password" name="password" autoComplete="new-password" minLength={8} required /><small>At least 8 characters. They can change it after signing in.</small></div>
          </ActionForm>
        </section>
      </div>
    </>
  );
}
