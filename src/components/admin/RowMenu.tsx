"use client";

import Link from "next/link";
import { useId, useRef, useState, useTransition } from "react";
import { Copy, Ellipsis, Eye, EyeOff, MonitorCheck, Pencil, Trash2, Upload } from "lucide-react";
import { deleteItem, settlePending, toggleDraft, type Result } from "@/app/admin/actions";
import { cx } from "@/lib/utils";
import s from "./admin.module.css";

interface Props {
  at: { key: string; index: number; print: string; title: string };
  off: boolean;
  /** Its page on the website. */
  view: string;
  /** Saved changes that are not published yet. */
  pending?: boolean;
  /** Small photo and short line at the top of the menu. */
  photo?: string;
  note?: string;
}

/** Edit button of one item, with everything else in a small menu. */
export function RowMenu({ at, off, view, pending, photo, note }: Props) {
  const id = useId();
  const menu = useRef<HTMLDivElement>(null), box = useRef<HTMLDialogElement>(null);
  const [error, setError] = useState("");
  const [waiting, start] = useTransition();
  const { title } = at;

  const run = (action: (prev: Result, data: FormData) => Promise<Result>, extra: Record<string, number> = {}) => start(async () => {
    const data = new FormData();
    for (const [k, v] of Object.entries({ ...at, ...extra })) data.set(k, String(v));
    const r = await action({}, data);
    setError(r?.error ?? "");
    if (!r?.error) menu.current?.hidePopover();
  });

  /** Opens under the button, or above it near the foot of the screen. */
  const place = (button: HTMLElement) => {
    const r = button.getBoundingClientRect(), up = window.innerHeight - r.bottom < 380, el = menu.current!;
    // Lines up with the right side of the button, or with its left side where the side menu is in the way.
    const width = document.documentElement.clientWidth, left = button.closest("main")?.getBoundingClientRect().left ?? 0;
    const right = r.right - 256 < left ? width - r.left - 256 : width - r.right;
    el.style.setProperty("--right", `${Math.max(8, Math.min(right, width - 264))}px`);
    el.dataset.up = String(up);
    el.style.setProperty("--top", up ? "auto" : `${r.bottom + 6}px`);
    el.style.setProperty("--bottom", up ? `${window.innerHeight - r.top + 6}px` : "auto");
    setError("");
    window.addEventListener("scroll", () => el.hidePopover(), { once: true, passive: true });
  };

  return (
    <div className={s.actions}>
      <Link href={`/admin/content/${at.key}/${at.index}/`} className={cx(s.btn, s.editBtn)} aria-label={`Edit ${title}`}><Pencil size={16} aria-hidden="true" />Edit</Link>
      <button type="button" className={cx(s.btn, s.icon)} popoverTarget={id} aria-label={`More for ${title}`} data-tip="More" onClick={(e) => place(e.currentTarget)}><Ellipsis size={18} aria-hidden="true" /></button>
      <div ref={menu} id={id} popover="auto" className={s.rowMenu} role="group" aria-label={`More for ${title}`}>
        <p className={s.rowMenuHead}>{photo && <img src={photo} alt="" loading="lazy" />}<span><strong>{title}</strong>{note && <small>{note}</small>}</span></p>
        {(off || pending) && <a href={`/admin/preview/?to=${view}`} target="_blank" onClick={() => menu.current?.hidePopover()}><span className={s.glyph}><MonitorCheck size={16} aria-hidden="true" /></span><span>Preview<small>See it before you publish</small></span></a>}
        {pending && <button type="button" disabled={waiting} onClick={() => run(settlePending)}><span className={s.glyph}><Upload size={16} aria-hidden="true" /></span><span>Publish changes<small>Replace the version on the website</small></span></button>}
        {!off && <a href={view} target="_blank" onClick={() => menu.current?.hidePopover()}><span className={s.glyph}><Eye size={16} aria-hidden="true" /></span><span>View on website<small>Opens in a new tab</small></span></a>}
        <button type="button" disabled={waiting} onClick={() => run(toggleDraft, { hide: off ? 0 : 1 })}><span className={s.glyph}>{off ? <Upload size={16} aria-hidden="true" /> : <EyeOff size={16} aria-hidden="true" />}</span><span>{off ? "Publish" : "Move to draft"}<small>{off ? "Show it on the website" : "Hide it from the website"}</small></span></button>
        <Link href={`/admin/content/${at.key}/new/?copy=${at.index}`}><span className={s.glyph}><Copy size={16} aria-hidden="true" /></span><span>Duplicate<small>Start a new one from this</small></span></Link>
        <button type="button" className={s.rowMenuDelete} disabled={waiting} onClick={() => { menu.current?.hidePopover(); box.current?.showModal(); }}><span className={s.glyph}><Trash2 size={16} aria-hidden="true" /></span><span>Delete<small>Can be brought back from History</small></span></button>
        <div aria-live="polite">{error && <p className={cx(s.note, s.wrong)}>{error}</p>}</div>
      </div>
      <dialog ref={box} className={s.dialog} aria-label={`Delete ${title}`}>
        <div className={s.stack}>
          <p><strong>{`Delete "${title}"?`}</strong></p>
          <p className={s.muted}>It disappears from the website. You can bring it back from History.</p>
          <div className={s.row}>
            <button type="button" className={cx(s.btn, s.danger)} disabled={waiting} onClick={() => run(deleteItem)}>{waiting ? "Please wait" : "Yes, delete"}</button>
            <button type="button" className={s.btn} onClick={() => box.current?.close()}>Cancel</button>
          </div>
          <div aria-live="polite" className={s.live}>{error && <p className={cx(s.note, s.wrong)}>{error}</p>}</div>
        </div>
      </dialog>
    </div>
  );
}
