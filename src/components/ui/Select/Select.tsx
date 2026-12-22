"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cx } from "@/lib/utils";
import styles from "./Select.module.css";

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  label: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  /** Shown when value is "" (the "all" choice). */
  placeholder?: string;
  /** Form field name: adds a hidden input so the value is submitted. */
  name?: string;
  hideLabel?: boolean;
  className?: string;
}

/**
 * Custom dropdown in the site style. Follows the ARIA "select-only combobox"
 * pattern: button opens a listbox; arrows, Home, End, Enter, Escape and
 * type-to-find all work from the keyboard.
 */
export function Select({ label, value, options, onChange, placeholder, name, hideLabel, className }: SelectProps) {
  const id = useId();
  const all: SelectOption[] = placeholder ? [{ value: "", label: placeholder }, ...options] : options;
  const selectedIndex = Math.max(0, all.findIndex((o) => o.value === value));
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(selectedIndex);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: "", at: 0 });

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: globalThis.KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", close); document.removeEventListener("keydown", esc); };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const openList = () => { setActive(selectedIndex); setOpen(true); };
  const choose = (i: number) => { onChange(all[i].value); setOpen(false); };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = all.length - 1;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        if (!open) openList(); else setActive((a) => Math.min(last, a + 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        if (!open) openList(); else setActive((a) => Math.max(0, a - 1));
        break;
      case "Home":
        if (open) { e.preventDefault(); setActive(0); }
        break;
      case "End":
        if (open) { e.preventDefault(); setActive(last); }
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        if (open) choose(active); else openList();
        break;
      case "Escape":
        if (open) { e.preventDefault(); setOpen(false); }
        break;
      case "Tab":
        if (open) choose(active);
        break;
      default:
        if (e.key.length === 1 && /\S/.test(e.key)) {
          const now = Date.now();
          typed.current.text = now - typed.current.at > 600 ? e.key.toLowerCase() : typed.current.text + e.key.toLowerCase();
          typed.current.at = now;
          const hit = all.findIndex((o) => o.label.toLowerCase().startsWith(typed.current.text));
          if (hit >= 0) { if (!open) setOpen(true); setActive(hit); }
        }
    }
  };

  const current = all[selectedIndex];
  return (
    <div ref={rootRef} className={cx(styles.root, open && styles.open, className)}>
      <span id={`${id}-label`} className={hideLabel ? "visually-hidden" : styles.label}>{label}</span>
      <button
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-label ${id}-value`}
        aria-activedescendant={open ? `${id}-opt-${active}` : undefined}
        className={cx(styles.trigger, value === "" && placeholder && styles.isPlaceholder)}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
      >
        <span id={`${id}-value`} className={styles.value}>{current?.label}</span>
        <ChevronDown size={16} strokeWidth={2} aria-hidden="true" className={styles.chevron} />
      </button>
      <ul ref={listRef} id={`${id}-list`} role="listbox" aria-labelledby={`${id}-label`} className={styles.list} hidden={!open}>
        {all.map((o, i) => (
          <li
            key={o.value || "__all"}
            id={`${id}-opt-${i}`}
            data-index={i}
            role="option"
            aria-selected={i === selectedIndex}
            className={cx(styles.option, i === active && styles.active, i === selectedIndex && styles.selected)}
            onPointerEnter={() => setActive(i)}
            onPointerDown={(e) => e.preventDefault()}
            onClick={() => choose(i)}
          >
            <span>{o.label}</span>
            {i === selectedIndex && <Check size={15} strokeWidth={2.2} aria-hidden="true" />}
          </li>
        ))}
      </ul>
      {name && <input type="hidden" name={name} value={value} />}
    </div>
  );
}
