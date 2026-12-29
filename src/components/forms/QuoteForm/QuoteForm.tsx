"use client";

import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { Suspense, useActionState, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/forms/FormField";
import { shortName } from "@/components/product/VariantPicker";
import { Turnstile } from "@/components/forms/Turnstile";
import { submitQuote, type FormState } from "@/lib/actions/submitQuote";
import styles from "./QuoteForm.module.css";

const initial: FormState = { status: "idle", message: "" };

/** Same rules and messages as the server check (lib/actions/submitQuote.ts), run in the browser first. */
const RULES: Record<string, (v: string) => string | undefined> = {
  product: (v) => (v ? undefined : "Please tell us which product you need."),
  quantity: (v) => (v ? undefined : "Please enter an approximate quantity."),
  city: (v) => (v ? undefined : "Please enter your city and country."),
  name: (v) => (v ? undefined : "Please enter your name."),
  phone: (v) => (/^[+()\d\s-]{7,20}$/.test(v) ? undefined : "Please enter a valid phone number."),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? undefined : "Please enter a valid email address."),
};
const ORDER = ["product", "quantity", "city", "name", "phone", "email"];

/** Scroll the field to the middle of the screen (clear of the fixed header) and put the cursor in it. */
function goTo(el: HTMLElement) {
  const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "center" });
  el.focus({ preventScroll: true });
}

/** Product name to its photo and line, for the preview beside the Product field. */
export type ProductPhotos = Record<string, { src: string; line: string; cap?: number }>;

interface QuoteFormProps {
  /** For example "2 hours". */
  reply: string;
  defaultProduct?: string;
  productOptions: string[];
  productPhotos: ProductPhotos;
}

/** Reads ?product= so the page itself can stay static. */
function QuoteFormWithParams({ productOptions, productPhotos, reply }: Omit<QuoteFormProps, "defaultProduct">) {
  const product = useSearchParams().get("product") ?? "";
  return <QuoteFormInner key={product} defaultProduct={product} productOptions={productOptions} productPhotos={productPhotos} reply={reply} />;
}

/** Request a Quote, pre-filled from the product page. No payment, cart or checkout. */
export function QuoteForm({ productOptions, productPhotos, reply }: Omit<QuoteFormProps, "defaultProduct">) {
  return (
    <Suspense fallback={<QuoteFormInner productOptions={productOptions} productPhotos={productPhotos} reply={reply} />}>
      <QuoteFormWithParams productOptions={productOptions} productPhotos={productPhotos} reply={reply} />
    </Suspense>
  );
}

function QuoteFormInner({ defaultProduct = "", productOptions, productPhotos, reply }: QuoteFormProps) {
  const [state, action, pending] = useActionState(submitQuote, initial);
  const e = state.errors ?? {};
  const v = state.values ?? {};
  // Follows the Product field, so the photo changes when another product is picked.
  const [chosen, setChosen] = useState(v.product ?? defaultProduct);
  // Browser-side errors: shown when a field is left wrong, and all at once on Send.
  const [errs, setErrs] = useState<Record<string, string | undefined>>({});
  const err = (name: string) => (name in errs ? errs[name] : e[name]);
  const check = (el: HTMLInputElement | HTMLTextAreaElement) => {
    const rule = RULES[el.name];
    if (rule) setErrs((prev) => ({ ...prev, [el.name]: rule(el.value.trim()) }));
  };
  const photo = productPhotos[chosen.trim()];
  // Other sizes in the same line, smallest first, so the size can be changed right here.
  const sameLine = photo
    ? Object.entries(productPhotos)
        .filter(([, p]) => p.line === photo.line)
        .sort(([, a], [, b]) => (a.cap ?? 1e9) - (b.cap ?? 1e9))
        .map(([name]) => name)
    : [];
  const pick = (name: string, el: HTMLElement) => {
    const input = el.closest("form")?.elements.namedItem("product") as HTMLInputElement | null;
    if (input) input.value = name;
    setChosen(name);
    setErrs((prev) => ({ ...prev, product: undefined }));
  };

  if (state.status === "success") {
    return (
      <div className={styles.success} role="status">
        <p className={styles.successTitle}>Request received</p>
        <p>{state.message}</p>
      </div>
    );
  }

  return (
    <form
      action={action}
      className={styles.form}
      noValidate
      onInput={(ev) => {
        const t = ev.target as HTMLInputElement;
        if (t.name === "product") setChosen(t.value);
        // Once a field has shown an error, re-check it as the person types so it clears straight away.
        if (errs[t.name]) check(t);
      }}
      onBlur={(ev) => {
        const t = ev.target as unknown as HTMLInputElement;
        if (t.value.trim() || errs[t.name] !== undefined) check(t);
      }}
      onSubmit={(ev) => {
        const form = ev.currentTarget;
        const found: Record<string, string | undefined> = {};
        for (const name of ORDER) {
          const el = form.elements.namedItem(name) as HTMLInputElement | null;
          if (el) found[name] = RULES[name](el.value.trim());
        }
        setErrs(found);
        const first = ORDER.find((n) => found[n]);
        if (first) {
          ev.preventDefault();
          goTo(form.elements.namedItem(first) as HTMLElement);
        }
      }}
    >
      {state.status === "error" && !Object.values(errs).some(Boolean) && (
        <p className={styles.alert} role="alert">{state.message}</p>
      )}
      {Object.values(errs).some(Boolean) && (
        <p className={styles.alert} role="alert">
          {Object.values(errs).filter(Boolean).length === 1 ? "One field needs attention." : `${Object.values(errs).filter(Boolean).length} fields need attention.`} We have taken you to the first one.
        </p>
      )}
      <fieldset className={styles.set}>
        <legend className={styles.legend}><span className={styles.step} aria-hidden="true">1</span>Product</legend>
        {photo && (
          <div key={chosen} className={styles.picked} aria-live="polite">
            <span className={styles.pickedImg}>
              <Image src={photo.src} alt="" width={160} height={120} sizes="128px" />
            </span>
            <span className={styles.pickedText}>
              <span className={styles.pickedLabel}>Quote for</span>
              <span className={styles.pickedName}>{chosen.trim()}</span>
              {photo.line && <span className={styles.pickedLine}>{photo.line}</span>}
            </span>
          </div>
        )}
        {sameLine.length > 1 && (
          <div className={styles.sizes}>
            <label htmlFor="quote-size" className={styles.fieldLabel}>Change size</label>
            <span className={styles.selectWrap}>
              <select
                id="quote-size"
                className={styles.select}
                value={sameLine.includes(chosen.trim()) ? chosen.trim() : ""}
                onChange={(ev) => pick(ev.target.value, ev.currentTarget)}
              >
                {sameLine.map((name) => (
                  <option key={name} value={name}>{shortName(name)}</option>
                ))}
              </select>
              <ChevronDown size={18} strokeWidth={2} aria-hidden="true" className={styles.selectIcon} />
            </span>
          </div>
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
            error={err("product")}
            hint="Start typing to pick from our range, or describe what you need."
          />
          <datalist id="product-options">
            {productOptions.map((p) => <option key={p} value={p} />)}
          </datalist>
          <FormField label="Quantity" name="quantity" defaultValue={v.quantity} required placeholder="e.g. 5,000 pieces" error={err("quantity")} />
          <FormField label="City / country" name="city" defaultValue={v.city} required autoComplete="address-level2" error={err("city")} />
        </div>
      </fieldset>

      <fieldset className={styles.set}>
        <legend className={styles.legend}><span className={styles.step} aria-hidden="true">2</span>Your details</legend>
        <div className={styles.grid}>
          <FormField label="Name" name="name" defaultValue={v.name} required autoComplete="name" error={err("name")} />
          <FormField label="Company" name="company" defaultValue={v.company} autoComplete="organization" />
          <FormField label="Phone" name="phone" defaultValue={v.phone} type="tel" required autoComplete="tel" error={err("phone")} />
          <FormField label="Email" name="email" defaultValue={v.email} type="email" required autoComplete="email" error={err("email")} />
        </div>
      </fieldset>

      <fieldset className={styles.set}>
        <legend className={styles.legend}><span className={styles.step} aria-hidden="true">3</span>Anything else <span className={styles.optional}>(optional)</span></legend>
        <div className={styles.grid}>
          <FormField label="Message" name="message" defaultValue={v.message} multiline wide placeholder="Colour, closure, delivery date or anything else we should know." />
        </div>
      </fieldset>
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
        <p className={styles.small}>We reply within {reply}. Fields marked * are required.</p>
      </div>
    </form>
  );
}
