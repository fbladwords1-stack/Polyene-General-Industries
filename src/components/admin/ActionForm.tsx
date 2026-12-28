"use client";

import { useActionState, useRef, useState } from "react";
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
  tone?: "primary" | "danger" | "icon";
  /** The question opens in a small box over the page instead of in the row. */
  float?: boolean;
  disabled?: boolean;
  /** Asks this question before going ahead. */
  confirm?: string;
  className?: string;
  children?: React.ReactNode;
}

/** A form for one server action, with its message, waiting state and an optional second step. */
export function ActionForm({ action, hidden = {}, submit, label, tone, disabled, confirm, float, className, children }: Props) {
  const [result, run, waiting] = useActionState(action, {} as Result);
  const [asking, setAsking] = useState(false);
  const button = cx(s.btn, tone && s[tone]);
  if (float) return <FloatForm {...{ run, waiting, result, hidden, submit, label, confirm, className }} />;
  return (
    <form action={run} className={className ?? s.stack}>
      {Object.entries(hidden).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
      {children}
      {confirm && !asking ? (
        <div><button type="button" className={button} disabled={disabled} aria-label={label} title={label} onClick={() => setAsking(true)}>{submit}</button></div>
      ) : (
        <div className={s.row}>
          {confirm && <span>{confirm}</span>}
          <button type="submit" className={button} disabled={disabled || waiting} aria-label={label} title={label}>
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

interface FloatProps { run: (d: FormData) => void; waiting: boolean; result: Result; hidden: Record<string, string | number>; submit: React.ReactNode; label?: string; confirm?: string }

/** An icon that asks in a small window before it goes ahead. */
function FloatForm({ run, waiting, result, hidden, submit, label, confirm }: FloatProps) {
  const box = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className={cx(s.btn, s.icon, s.danger)} aria-label={label} title={label} onClick={() => box.current?.showModal()}>{submit}</button>
      <dialog ref={box} className={s.dialog} aria-label={label}>
        <form action={run} className={s.stack}>
          {Object.entries(hidden).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
          <p><strong>{confirm}</strong></p>
          <p className={s.muted}>It disappears from the website. You can bring it back from History.</p>
          <div className={s.row}>
            <button type="submit" className={cx(s.btn, s.danger)} disabled={waiting}>{waiting ? "Please wait" : "Yes, delete"}</button>
            <button type="button" className={s.btn} onClick={() => box.current?.close()}>Cancel</button>
          </div>
          <div aria-live="polite" className={s.live}>{result.error && <p className={cx(s.note, s.wrong)}>{result.error}</p>}</div>
        </form>
      </dialog>
    </>
  );
}
