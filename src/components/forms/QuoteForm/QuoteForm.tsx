"use client";

import { Suspense, useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/forms/FormField";
import { Turnstile } from "@/components/forms/Turnstile";
import { submitQuote, type FormState } from "@/lib/actions/submitQuote";
import styles from "./QuoteForm.module.css";

const initial: FormState = { status: "idle", message: "" };

interface QuoteFormProps {
  defaultProduct?: string;
  productOptions: string[];
}

/** Reads ?product= so the page itself can stay static. */
function QuoteFormWithParams({ productOptions }: { productOptions: string[] }) {
  const product = useSearchParams().get("product") ?? "";
  return <QuoteFormInner key={product} defaultProduct={product} productOptions={productOptions} />;
}

/** Request a Quote, pre-filled from the product page. No payment, cart or checkout. */
export function QuoteForm({ productOptions }: { productOptions: string[] }) {
  return (
    <Suspense fallback={<QuoteFormInner productOptions={productOptions} />}>
      <QuoteFormWithParams productOptions={productOptions} />
    </Suspense>
  );
}

function QuoteFormInner({ defaultProduct = "", productOptions }: QuoteFormProps) {
  const [state, action, pending] = useActionState(submitQuote, initial);
  const e = state.errors ?? {};
  const v = state.values ?? {};

  if (state.status === "success") {
    return (
      <div className={styles.success} role="status">
        <p className={styles.successTitle}>Request received</p>
        <p>{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} className={styles.form} noValidate>
      {state.status === "error" && (
        <p className={styles.alert} role="alert">{state.message}</p>
      )}
      <div className={styles.grid}>
        <FormField
          label="Product"
          name="product"
          required
          wide
          defaultValue={v.product ?? defaultProduct}
          list="product-options"
          autoComplete="off"
          error={e.product}
          hint="Start typing to pick from our range, or describe what you need."
        />
        <datalist id="product-options">
          {productOptions.map((p) => <option key={p} value={p} />)}
        </datalist>
        <FormField label="Quantity" name="quantity" defaultValue={v.quantity} required placeholder="e.g. 5,000 pieces" error={e.quantity} />
        <FormField label="City / country" name="city" defaultValue={v.city} required autoComplete="address-level2" error={e.city} />
        <FormField label="Name" name="name" defaultValue={v.name} required autoComplete="name" error={e.name} />
        <FormField label="Company" name="company" defaultValue={v.company} autoComplete="organization" />
        <FormField label="Phone" name="phone" defaultValue={v.phone} type="tel" required autoComplete="tel" error={e.phone} />
        <FormField label="Email" name="email" defaultValue={v.email} type="email" required autoComplete="email" error={e.email} />
        <FormField label="Message" name="message" defaultValue={v.message} multiline wide placeholder="Colour, closure, delivery date or anything else we should know." />
      </div>
      {/* Honeypot: hidden from people, tempting to bots */}
      <div className={styles.hp} aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <Turnstile />
      <div className={styles.footer}>
        <Button type="submit" arrow size="lg" disabled={pending}>
          {pending ? "Sending..." : "Send request"}
        </Button>
        <p className={styles.small}>We reply within one working day. Fields marked * are required.</p>
      </div>
    </form>
  );
}
