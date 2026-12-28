"use client";

import { useActionState, useState } from "react";
import type { Result } from "@/app/admin/actions";
import { cx } from "@/lib/utils";
import s from "./admin.module.css";

interface Props {
  action: (prev: Result, data: FormData) => Promise<Result>;
  /** Values sent along without a visible field. */
  hidden?: Record<string, string | number>;
  submit: React.ReactNode;
  /** Spoken name when the button only shows an icon. */
  label?: string;
  /** Short tooltip of an icon button. */
  tip?: string;
  tone?: "primary" | "danger" | "icon";
  disabled?: boolean;
  /** Asks this question before going ahead. */
  confirm?: string;
  className?: string;
  children?: React.ReactNode;
}

/** A form for one server action, with its message, waiting state and an optional second step. */
export function ActionForm({ action, hidden = {}, submit, label, tip, tone, disabled, confirm, className, children }: Props) {
  const [result, run, waiting] = useActionState(action, {} as Result);
  const [asking, setAsking] = useState(false);
  const button = cx(s.btn, tone && s[tone]);
  return (
    <form action={run} className={className ?? s.stack}>
      {Object.entries(hidden).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
      {children}
      {confirm && !asking ? (
        <div><button type="button" className={button} disabled={disabled} aria-label={label} data-tip={tip} onClick={() => setAsking(true)}>{submit}</button></div>
      ) : (
        <div className={s.row}>
          {confirm && <span>{confirm}</span>}
          <button type="submit" className={button} disabled={disabled || waiting} aria-label={label} data-tip={tip}>
            {confirm ? "Yes, go ahead" : waiting && tone !== "icon" ? "Please wait" : submit}
          </button>
          {confirm && <button type="button" className={s.btn} onClick={() => setAsking(false)}>Cancel</button>}
        </div>
      )}
      <div aria-live="polite" className={s.live}>
        {result.error && <p className={cx(s.note, s.wrong)}>{result.error}</p>}
        {result.ok && <p className={cx(s.note, s.good)}>{result.ok}</p>}
      </div>
    </form>
  );
}
