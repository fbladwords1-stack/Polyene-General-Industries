import { ActionForm } from "@/components/admin/ActionForm";
import { PasswordInput } from "@/components/admin/PasswordInput";
import s from "@/components/admin/admin.module.css";
import { requireUser } from "@/lib/admin/auth";
import { changePassword } from "../../actions";

export const metadata = { title: "My password" };

export default async function AccountPage() {
  const me = await requireUser();
  return (
    <>
      <div className={s.head}><div><h1>My password</h1><p>{me.email}</p></div></div>
      <div className={s.cols}>
        <section className={s.panel}>
          <ActionForm action={changePassword} submit="Change password" tone="primary">
            <div className={s.field}><label htmlFor="current">Current password</label><PasswordInput id="current" name="current" autoComplete="current-password" required /></div>
            <div className={s.field}><label htmlFor="password">New password</label><PasswordInput id="password" name="password" autoComplete="new-password" minLength={8} required /><small>At least 8 characters.</small></div>
          </ActionForm>
        </section>
      </div>
    </>
  );
}
