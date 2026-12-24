"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/forms/FormField";
import { Turnstile } from "@/components/forms/Turnstile";
import { submitContact, type FormState } from "@/lib/actions/submitQuote";
import styles from "./ContactForm.module.css";

const initial: FormState = { status: "idle", message: "" };

export function ContactForm({ dark = false, submitLabel = "Send message" }: { dark?: boolean; submitLabel?: string } = {}) {
  const [state, action, pending] = useActionState(submitContact, initial);
  const e = state.errors ?? {};
  const v = state.values ?? {};

  if (state.status === "success") {
    return <p className={`${styles.success} ${dark ? styles.successDark : ""}`} role="status">{state.message}</p>;
  }

  return (
    <form action={action} className={`${styles.form} ${dark ? styles.dark : ""}`} noValidate>
      {state.status === "error" && <p className={styles.alert} role="alert">{state.message}</p>}
      <div className={styles.grid}>
        <FormField label="Name" name="name" defaultValue={v.name} required autoComplete="name" error={e.name} />
        <FormField label="Company" name="company" defaultValue={v.company} autoComplete="organization" />
        <FormField label="Phone" name="phone" defaultValue={v.phone} type="tel" required autoComplete="tel" error={e.phone} />
        <FormField label="Email" name="email" defaultValue={v.email} type="email" required autoComplete="email" error={e.email} />
        <FormField label="Message" name="message" defaultValue={v.message} multiline wide required error={e.message} />
      </div>
      <div className={styles.hp} aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <Turnstile />
      <div>
        <Button type="submit" variant={dark ? "ghost" : "outline"} arrow disabled={pending}>{pending ? "Sending..." : submitLabel}</Button>
      </div>
    </form>
  );
}
