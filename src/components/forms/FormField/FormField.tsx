import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cx } from "@/lib/utils";
import styles from "./FormField.module.css";

interface BaseField {
  label: string;
  name: string;
  error?: string;
  hint?: string;
  wide?: boolean;
}

type InputField = BaseField & { multiline?: false } & InputHTMLAttributes<HTMLInputElement>;
type AreaField = BaseField & { multiline: true } & TextareaHTMLAttributes<HTMLTextAreaElement>;

/** Labelled form field with inline error, linked by aria-describedby. */
export function FormField(props: InputField | AreaField) {
  const { label, name, error, hint, wide, multiline, ...rest } = props;
  const id = `field-${name}`;
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={cx(styles.field, wide && styles.wide)}>
      <label htmlFor={id} className={styles.label}>
        {label}
        {rest.required && <span aria-hidden="true"> *</span>}
      </label>
      {multiline ? (
        <textarea
          id={id}
          name={name}
          className={styles.control}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          rows={5}
          {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          id={id}
          name={name}
          className={styles.control}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          {...(rest as InputHTMLAttributes<HTMLInputElement>)}
        />
      )}
      {hint && <p id={`${id}-hint`} className={styles.hint}>{hint}</p>}
      {error && <p id={`${id}-error`} className={styles.error}>{error}</p>}
    </div>
  );
}
