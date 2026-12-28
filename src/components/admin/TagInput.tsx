"use client";

import { useRef, useState } from "react";
import { X } from "lucide-react";
import s from "./admin.module.css";

interface Props { id: string; tags: string[]; onChange: (v: string[]) => void; describedBy?: string }

/** Tags as they look on the website. Enter or a comma adds one, the x removes it, Clear all removes every tag. */
export function TagInput({ id, tags, onChange, describedBy }: Props) {
  const [text, setText] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const add = (raw: string) => {
    const next = [...tags];
    for (const t of raw.split(/[,#\n]/).map((x) => x.trim())) if (t && !next.some((x) => x.toLowerCase() === t.toLowerCase())) next.push(t);
    if (next.length > tags.length) onChange(next);
    setText("");
  };
  const remove = (i: number) => { onChange(tags.filter((_, k) => k !== i)); input.current?.focus(); };
  return (
    <div className={s.tagBox} onClick={(e) => { if (e.target === e.currentTarget) input.current?.focus(); }}>
      {tags.map((t, i) => (
        <span key={t} className={s.tagChip}>#{t}<button type="button" aria-label={`Remove ${t}`} data-tip="Remove" onClick={() => remove(i)}><X size={14} aria-hidden="true" /></button></span>
      ))}
      <input
        ref={input} id={id} value={text} aria-describedby={describedBy} placeholder={tags.length ? "Add a tag" : "Type a tag and press Enter"} autoComplete="off" enterKeyHint="done"
        onChange={(e) => (/[,\n]/.test(e.target.value) ? add(e.target.value) : setText(e.target.value))}
        onKeyDown={(e) => {
          if (e.nativeEvent.isComposing) return;
          if (e.key === "Enter") { e.preventDefault(); add(text); }
          if (e.key === "Backspace" && !text && tags.length) remove(tags.length - 1);
        }}
        onPaste={(e) => { const t = e.clipboardData.getData("text"); if (/[,#\n]/.test(t)) { e.preventDefault(); add(`${text}\n${t}`); } }}
        onBlur={() => { if (text.trim()) add(text); }}
      />
      {tags.length > 1 && <button type="button" className={s.tagClear} onClick={() => { onChange([]); setText(""); input.current?.focus(); }}>Clear all</button>}
    </div>
  );
}
