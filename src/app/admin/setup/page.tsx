import { redirect } from "next/navigation";
import { ActionForm } from "@/components/admin/ActionForm";
import { PasswordInput } from "@/components/admin/PasswordInput";
import s from "@/components/admin/admin.module.css";
import { hasUsers, setupNeedsKey } from "@/lib/admin/auth";
import { dbEnabled } from "@/lib/db";
import { setup } from "../actions";

export const metadata = { title: "First account" };

export default async function SetupPage() {
  if (!dbEnabled || (await hasUsers())) redirect("/admin/login/");
  return (
    <main className={s.gate}>
      <div className={s.panel}>
        <h1>Create the first account</h1>
        <p className={s.muted}>This account can do everything, including adding the rest of the team.</p>
        <ActionForm action={setup} submit="Create account" tone="primary">
          {setupNeedsKey && <div className={s.field}><label htmlFor="key">Setup code</label><PasswordInput id="key" name="key" autoComplete="off" required /><small>The ADMIN_SETUP_KEY from the project settings.</small></div>}
          <div className={s.field}><label htmlFor="name">Your name</label><input id="name" name="name" autoComplete="name" required className={s.input} /></div>
          <div className={s.field}><label htmlFor="email">Email</label><input id="email" name="email" type="email" autoComplete="username" required className={s.input} /></div>
          <div className={s.field}><label htmlFor="password">Password</label><PasswordInput id="password" name="password" autoComplete="new-password" minLength={8} required /><small>At least 8 characters.</small></div>
        </ActionForm>
      </div>
    </main>
  );
}
