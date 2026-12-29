"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, CalendarDays, ChevronDown } from "lucide-react";
import s from "./admin.module.css";

export interface Point { label: string; n: number }
/** Same height as --h in the styles, so the bars match the lines. */
const H = 168;
const PERIODS = [
  { value: "7", label: "Last 7 days", size: 7 },
  { value: "10", label: "Last 10 days", size: 10 },
  { value: "30", label: "Last month", size: 30 },
  { value: "w", label: "Last 12 weeks", size: 12 },
];
const words = (n: number) => `${n} ${n === 1 ? "request" : "requests"}`;

/** Requests over a period the reader picks. Holds twice the period, to compare with the time before. */
export function Overview({ days, weeks }: { days: Point[]; weeks: Point[] }) {
  const [value, setValue] = useState("30");
  const period = PERIODS.find((p) => p.value === value)!;
  const all = value === "w" ? weeks : days;
  const now = all.slice(-period.size), before = all.slice(-period.size * 2, -period.size);
  const sum = (list: Point[]) => list.reduce((a, p) => a + p.n, 0);
  const total = sum(now), change = total - sum(before);
  const most = Math.max(...now.map((p) => p.n));
  // An even top number, so the middle line is a whole number too.
  const step = most <= 4 ? 2 : most <= 20 ? Math.ceil(most / 2) : Math.ceil(most / 20) * 10;
  const top = step * 2;
  const best = most ? now.findLastIndex((p) => p.n === most) : -1;
  // About six dates fit under the bars.
  const every = Math.ceil(now.length / 6);
  const Arrow = change < 0 ? ArrowDown : ArrowUp;

  return (
    <section className={s.panel}>
      <div className={s.panelHead}>
        <h2>Requests over time</h2>
        <label className={s.period}>
          <CalendarDays size={16} aria-hidden="true" /><span className="visually-hidden">Period</span>
          <select value={value} onChange={(e) => setValue(e.target.value)}>{PERIODS.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}</select>
          <ChevronDown size={16} aria-hidden="true" />
        </label>
      </div>
      <p className={s.sum} aria-live="polite">
        <strong>{total}</strong>
        <span className={s.trend} data-up={change > 0}>{change === 0 ? "Same" : <><Arrow size={13} aria-hidden="true" />{Math.abs(change)} {change > 0 ? "more" : "fewer"}</>}</span>
        <span className={s.muted}>{change === 0 ? "as" : "than"} the {value === "w" ? "12 weeks" : value === "30" ? "month" : `${period.size} days`} before</span>
      </p>
      {total ? (
        <div className={s.plot}>
          <svg width="0" height="0" aria-hidden="true"><defs><pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" className={s.hatchBack} /><rect width="2" height="7" className={s.hatchLine} /></pattern></defs></svg>
          <div className={s.scale} aria-hidden="true"><span>{top}</span><span>{step}</span><span>0</span></div>
          <div className={s.lines} aria-hidden="true"><i /><i /><i /></div>
          <ol role="list" data-many={now.length > 12 || undefined}>
            {now.map((p, i) => {
              const h = Math.round((p.n / top) * H);
              return (
                <li key={p.label} tabIndex={0} data-best={i === best || undefined} data-edge={i < now.length * 0.12 ? "start" : i >= now.length * 0.88 ? "end" : undefined}>
                  <div>
                    <span className={s.tip}>{value === "w" && "Week of "}{p.label}<strong>{words(p.n)}</strong></span>
                    <i className={s.point} aria-hidden="true" />
                    {/* Taller than it looks: the rounded foot is cut off at the line. */}
                    <svg height={Math.max(h, 2)} width="100%" aria-hidden="true">{h > 0 ? <rect x="0.5" y="0.5" height={h + 6} rx="4" /> : <rect y="0" height="2" />}</svg>
                  </div>
                  <span className={s.day} data-near={i === now.length - 1 - every || undefined} aria-hidden="true">{(now.length - 1 - i) % every === 0 ? p.label : ""}</span>
                </li>
              );
            })}
          </ol>
        </div>
      ) : <p className={s.empty}>Nothing in this period yet.</p>}
    </section>
  );
}
