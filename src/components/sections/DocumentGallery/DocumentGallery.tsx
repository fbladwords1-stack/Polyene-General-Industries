"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { DocumentScan } from "@/types";
import styles from "./DocumentGallery.module.css";

/**
 * Letters and certificates: paper thumbnails that open in a lightbox (native <dialog>, so focus
 * stays inside and Escape closes it). Arrow keys or the buttons step through. Without JavaScript
 * each tile is still a plain link to the full-size scan.
 */
export function DocumentGallery({ items }: { items: DocumentScan[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const open = (e: MouseEvent<HTMLAnchorElement>, i: number) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    openerRef.current = e.currentTarget;
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = useCallback(() => dialogRef.current?.close(), []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
    };
    const onClose = () => { setIndex(null); openerRef.current?.focus(); };
    dlg.addEventListener("keydown", onKey);
    dlg.addEventListener("close", onClose);
    return () => { dlg.removeEventListener("keydown", onKey); dlg.removeEventListener("close", onClose); };
  }, [step]);

  const doc = index === null ? null : items[index];

  return (
    <>
      <ul className={styles.docs} role="list" data-stagger="">
        {items.map((d, i) => (
          <li key={d.src}>
            <a href={d.src} className={styles.docLink} onClick={(e) => open(e, i)} aria-haspopup="dialog">
              <span className={styles.docPaper}>
                <Image src={d.src} alt={d.alt} width={d.width} height={d.height} sizes="(min-width: 64em) 16rem, 45vw" className={styles.docImage} />
              </span>
              <span className={styles.docFrom}>{d.from}</span>
              <span className={styles.docTitle}>{d.title}{d.year ? `, ${d.year}` : ""}</span>
            </a>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-label={doc ? `${doc.from}: ${doc.title}` : "Document"}
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}
      >
        {doc && (
          <div className={styles.frame}>
            <div className={styles.bar}>
              <p className={styles.caption}>
                <span className={styles.docFrom}>{doc.from}</span>
                <span className={styles.capTitle}>{doc.title}{doc.year ? `, ${doc.year}` : ""}</span>
              </p>
              <span className={styles.count}>{index! + 1} / {items.length}</span>
              <button type="button" className={styles.btn} onClick={close} aria-label="Close" autoFocus>
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <div className={styles.stage}>
              <button type="button" className={`${styles.btn} ${styles.nav}`} onClick={() => step(-1)} aria-label="Previous document">
                <ChevronLeft size={22} aria-hidden="true" />
              </button>
              <Image key={doc.src} src={doc.src} alt={doc.alt} width={doc.width} height={doc.height} sizes="(min-width: 64em) 60rem, 95vw" className={styles.full} unoptimized />
              <button type="button" className={`${styles.btn} ${styles.nav}`} onClick={() => step(1)} aria-label="Next document">
                <ChevronRight size={22} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
