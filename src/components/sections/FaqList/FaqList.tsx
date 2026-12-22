"use client";

import { useId, useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { cx } from "@/lib/utils";
import type { Faq } from "@/types";
import styles from "./FaqList.module.css";

/**
 * Pactum-style help block: label row on top; on the left an intro, topic filters
 * and a "Still have questions?" prompt; on the right an accordion where one answer
 * is open at a time and slides open smoothly. Buttons carry aria-expanded and
 * aria-controls, so it works with keyboard and screen readers.
 */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  const id = useId();
  const topics = useMemo(() => ["All", ...Array.from(new Set(faqs.map((f) => f.category)))], [faqs]);
  const [topic, setTopic] = useState("All");
  const shown = useMemo(
    () => [...faqs].sort((a, b) => a.order - b.order).filter((f) => topic === "All" || f.category === topic),
    [faqs, topic],
  );
  const [open, setOpen] = useState<string | null>(shown[0]?.question ?? null);

  const pick = (t: string) => {
    setTopic(t);
    const first = faqs.filter((f) => t === "All" || f.category === t).sort((a, b) => a.order - b.order)[0];
    setOpen(first?.question ?? null);
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.head}>
        <h2 className={styles.label}>Help and FAQs</h2>
        <p className={styles.note}>Questions? We have answers for you.<span className={styles.dot} aria-hidden="true" /></p>
      </div>

      <div className={styles.grid}>
        <div className={styles.side}>
          <div className={styles.sideTop}>
            <p className={styles.intro}>Answers to the most common questions about ordering, delivery, our products and the Poly Dispenser.</p>
            <div className={styles.topics} role="group" aria-label="Filter questions by topic">
              {topics.map((t) => (
                <button key={t} type="button" className={cx(styles.topic, topic === t && styles.topicOn)} aria-pressed={topic === t} onClick={() => pick(t)}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className={styles.ask}>
            <p className={styles.askText}>Still have questions?</p>
            <Button href="/contact/" variant="primary" arrow>Ask a question</Button>
          </div>
        </div>

        <ul className={styles.list} role="list">
          {shown.map((f, i) => {
            const isOpen = open === f.question;
            const panel = `${id}-a${i}`;
            return (
              <li key={f.question} className={cx(styles.item, isOpen && styles.open)}>
                <h3 className={styles.qWrap}>
                  <button type="button" className={styles.q} aria-expanded={isOpen} aria-controls={panel} onClick={() => setOpen(isOpen ? null : f.question)}>
                    <span className={styles.qText}>{f.question}</span>
                    <span className={styles.icon} aria-hidden="true" />
                  </button>
                </h3>
                <div id={panel} className={styles.panel} role="region" aria-label={f.question}>
                  <div className={styles.panelInner}>
                    <p className={styles.answer}>{f.answer}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
