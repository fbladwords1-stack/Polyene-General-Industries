"use client";

import { useRef, useState } from "react";
import { Undo2, WandSparkles } from "lucide-react";
import { tidy, type Kind } from "@/lib/admin/tidy";
import s from "./admin.module.css";

type Box = HTMLInputElement | HTMLTextAreaElement;
interface Props {
  value: string; onChange: (v: string) => void; kind: Kind;
  /** Several pasted paragraphs, for fields that keep each one in its own box. */
  onSplit?: (parts: string[]) => () => void;
  /** Attributes of the field itself. */
  field?: React.InputHTMLAttributes<Box>;
}

/** Text field with spelling hints of the browser. Pasted text is cleaned, and the clean-up can be undone. */
export function Words({ value, onChange, kind, onSplit, field }: Props) {
  const box = useRef<Box>(null);
  const [undo, setUndo] = useState<(() => void) | null>(null);

  const paste = (e: React.ClipboardEvent<Box>) => {
    const raw = e.clipboardData.getData("text/plain"), el = e.currentTarget;
    if (!raw.trim()) return;
    const parts = tidy(raw, kind);
    const start = el.selectionStart ?? value.length, end = el.selectionEnd ?? start;
    const before = value.slice(0, start), after = value.slice(end);
    // A space at the edge of the pasted text still counts in the middle of a sentence.
    const lead = /^\s/.test(raw) && /\S$/.test(before) ? " " : "", tail = /\s$/.test(raw) && /^\S/.test(after) ? " " : "";
    if (onSplit && parts.length > 1) {
      e.preventDefault();
      const back = onSplit([before + lead + parts[0], ...parts.slice(1, -1), parts[parts.length - 1] + tail + after]);
      setUndo(() => back);
      return;
    }
    const text = lead + parts.join("\n") + tail;
    if (text === raw.replace(/\r\n?/g, "\n")) return;
    e.preventDefault();
    // Typed in through the browser, so Ctrl+Z works too.
    if (!document.execCommand("insertText", false, text)) onChange(before + text + after);
    setUndo(() => () => onChange(before + (kind === "line" ? raw.replace(/\s*[\r\n]+\s*/g, " ") : raw.replace(/\r\n?/g, "\n")) + after));
  };

  const all = { ...field, value, spellCheck: true, onPaste: paste, onChange: (e: React.ChangeEvent<Box>) => { setUndo(null); onChange(e.target.value); } };
  return (
    <>
      {kind === "line" ? <input {...all} ref={box as React.RefObject<HTMLInputElement>} type="text" /> : <textarea {...(all as React.TextareaHTMLAttributes<HTMLTextAreaElement>)} ref={box as React.RefObject<HTMLTextAreaElement>} />}
      <div role="status" className={s.tidied}>
        {undo && <p><WandSparkles size={15} aria-hidden="true" /><span>Spaces and lines cleaned. Please check the spelling.</span><button type="button" onClick={() => { undo(); setUndo(null); box.current?.focus(); }}><Undo2 size={14} aria-hidden="true" />Keep my original</button></p>}
      </div>
    </>
  );
}
