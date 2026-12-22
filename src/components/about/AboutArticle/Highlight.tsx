import type { ReactNode } from "react";
import styles from "./AboutArticle.module.css";

/** Names and phrases worth catching on a quick read. Words are never changed. */
const KEY_TERMS = [
  "Indian Railways", "World Bank Development Marketplace", "India Development Marketplace", "World Bank",
  "Winrock International", "Plasticon Award", "L-RAMP Award", "first maker", "drip irrigation",
  "solar-powered floating pump systems", "private limited company", "Indian Institute of Packaging",
  "EPR certificate", "M.\u00a0Parthasarathy", "M.\u00a0Narayan",
];

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const FIGURE = String.raw`(?:More than )?\d[\d,.]*\s?(?:mm|L|kVA|sq ft|crore|tonnes|%)(?![a-z])|\b(?:19|20)\d{2}s?\b`;
const PATTERN = new RegExp(`(${FIGURE})|(${KEY_TERMS.map(escape).join("|")})`, "g");

/** Splits a paragraph: a leading "1980s:" becomes a label, figures go bold, names get a marker. */
export function Highlight({ text }: { text: string }) {
  const lead = text.match(/^((?:19|20)\d{2}s(?: onward)?):\s*/);
  const body = lead ? text.slice(lead[0].length) : text;
  const out: ReactNode[] = [];
  let last = 0;
  const seen = new Set<string>();
  for (const m of body.matchAll(PATTERN)) {
    if (m.index! > last) out.push(body.slice(last, m.index));
    const repeat = !m[1] && seen.has(m[0]);
    seen.add(m[0]);
    out.push(m[1] ? <strong key={m.index} className={styles.fig}>{m[0]}</strong> : repeat ? m[0] : <mark key={m.index} className={styles.key}>{m[0]}</mark>);
    last = m.index! + m[0].length;
  }
  out.push(body.slice(last));
  return (
    <>
      {lead && <span className={styles.era}>{lead[1]}</span>}
      {out}
    </>
  );
}
