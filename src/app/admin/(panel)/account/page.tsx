import { ActionForm } from "@/components/admin/ActionForm";
import { Face } from "@/components/admin/Bits";
import { PasswordInput } from "@/components/admin/PasswordInput";
import s from "@/components/admin/admin.module.css";
import { requireUser } from "@/lib/admin/auth";
import { changePassword } from "../../actions";

export const metadata = { title: "My password" };

export default async function AccountPage() {
  const me = await requireUser();
  return (
    <>
      <div className={s.head}><div><h1>My password</h1><p>Use a password you do not use anywhere else.</p></div></div>
      <div className={s.cols}>
        <section className={s.panel}>
          <ActionForm action={changePassword} submit="Change password" tone="primary">
            <div className={s.field}><label htmlFor="current">Current password</label><PasswordInput id="current" name="current" autoComplete="current-password" required /></div>
            <div className={s.field}><label htmlFor="password">New password</label><PasswordInput id="password" name="password" autoComplete="new-password" minLength={8} required /><small>At least 8 characters.</small></div>
          </ActionForm>
        </section>
        <section className={s.panel}>
          <div className={s.withPhoto}><Face name={me.name} /><div><h2>{me.name}</h2><p className={s.muted}>{me.email}</p></div></div>
          <p><span className={s.tag} data-s="contacted">{me.role === "admin" ? "Admin" : "Editor"}</span></p>
          <p className={s.muted}>{me.role === "admin" ? "You can change everything, including enquiries and team accounts." : "You can change the website content."}</p>
        </section>
      </div>
    </>
  );
}
