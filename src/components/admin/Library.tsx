"use client";

import { useRef, useState } from "react";
import { Images, X } from "lucide-react";
import { photoLibrary, type LibraryPhoto } from "@/app/admin/actions";
import { cx } from "@/lib/utils";
import s from "./admin.module.css";

/** Picks a photo that is already on the website or was uploaded before. */
export function Library({ onPick }: { onPick: (photo: LibraryPhoto) => void }) {
  const box = useRef<HTMLDialogElement>(null);
  const [photos, setPhotos] = useState<LibraryPhoto[]>();
  const [failed, setFailed] = useState(false);
  const [find, setFind] = useState("");
  const open = () => {
    box.current?.showModal();
    setFind("");
    setFailed(false);
    photoLibrary().then(setPhotos, () => setFailed(true));
  };
  const low = find.trim().toLowerCase();
  const shown = photos?.filter((p) => !low || `${p.alt} ${p.name ?? ""} ${p.src}`.toLowerCase().includes(low));
  return (
    <>
      <button type="button" className={s.btn} onClick={open}><Images size={16} aria-hidden="true" />Photo library</button>
      <dialog ref={box} className={cx(s.dialog, s.library)} aria-label="Photo library">
        <div className={s.libraryHead}>
          <h2>Photo library</h2>
          <input className={s.input} type="search" placeholder="Search photos" aria-label="Search photos" value={find} onChange={(e) => setFind(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") e.preventDefault(); }} />
          <button type="button" className={cx(s.btn, s.icon)} aria-label="Close" onClick={() => box.current?.close()}><X size={18} aria-hidden="true" /></button>
        </div>
        {!shown ? <p className={s.muted} role="status">{failed ? "The photos could not be loaded. Close this and try again." : "Loading photos"}</p>
          : shown.length ? (
            <ul role="list" className={s.shots}>
              {shown.map((p) => (
                <li key={p.src}><button type="button" onClick={() => { onPick(p); box.current?.close(); }}><img src={p.src.replace(/([?&])w=\d+&h=\d+/, "$1w=320&h=240")} alt="" loading="lazy" /><span>{p.alt || p.name || "Uploaded photo"}</span></button></li>
              ))}
            </ul>
          ) : <p className={s.muted} role="status">No photo matches this search.</p>}
      </dialog>
    </>
  );
}
