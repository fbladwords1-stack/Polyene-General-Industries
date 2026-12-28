"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { cx } from "@/lib/utils";
import s from "./admin.module.css";

/** A password box with an eye button that shows or hides what was typed. */
export function PasswordInput(props: Omit<React.ComponentProps<"input">, "type" | "className">) {
  const [shown, setShown] = useState(false);
  const Icon = shown ? EyeOff : Eye;
  const label = shown ? "Hide password" : "Show password";
  return (
    <div className={s.secret}>
      <input {...props} type={shown ? "text" : "password"} autoCapitalize="none" autoCorrect="off" spellCheck={false} className={cx(s.input, s.secretInput)} />
      <button type="button" className={s.eye} aria-label={label} data-tip={label} aria-controls={props.id} onClick={() => setShown(!shown)}>
        <Icon size={18} aria-hidden="true" />
      </button>
    </div>
  );
}
