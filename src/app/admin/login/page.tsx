import { redirect } from "next/navigation";
import { ActionForm } from "@/components/admin/ActionForm";
import { PasswordInput } from "@/components/admin/PasswordInput";
import s from "@/components/admin/admin.module.css";
import { getUser, hasUsers } from "@/lib/admin/auth";
import { dbEnabled } from "@/lib/db";
import { login } from "../actions";

export const metadata = { title: "Sign in" };

export default async function LoginPage() {
  if (dbEnabled) {
    if (await getUser()) redirect("/admin/");
    if (!(await hasUsers())) redirect("/admin/setup/");
  }
  return (
    <main className={s.gate}>
      <div className={s.panel}>
        <h1>Polyene admin</h1>
        {dbEnabled ? (
          <ActionForm action={login} submit="Sign in" tone="primary">
            <div className={s.field}><label htmlFor="email">Email</label><input id="email" name="email" type="email" autoComplete="username" required className={s.input} /></div>
            <div className={s.field}><label htmlFor="password">Password</label><PasswordInput id="password" name="password" autoComplete="current-password" required /></div>
          </ActionForm>
        ) : (
          <p className={s.note}>The database is not connected yet. Add DATABASE_URL to the project settings, then restart or redeploy the site.</p>
        )}
      </div>
    </main>
  );
}
