import Link from "next/link";
import { cx } from "@/lib/utils";
import s from "./admin.module.css";

const initials = (name: string) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
/** The first letters of a name in a small square. */
export const Face = ({ name, soft }: { name: string; soft?: boolean }) => <span className={cx(s.face, soft && s.soft)} aria-hidden="true">{initials(name)}</span>;

export interface Tab { label: string; href: string; on: boolean; n?: number }
/** Links that narrow the list below them. */
export function Tabs({ label, tabs }: { label: string; tabs: Tab[] }) {
  return (
    <nav aria-label={label} className={s.tabs}>
      {tabs.map((t) => <Link key={t.href} href={t.href} scroll={false} aria-current={t.on ? "true" : undefined}>{t.label}{t.n !== undefined && <span>{t.n}</span>}</Link>)}
    </nav>
  );
}

export const State = ({ off, waiting }: { off: boolean; waiting?: boolean }) => <span className={s.tag} data-s={off || waiting ? "draft" : "live"}>{off ? "Draft" : waiting ? "Changes waiting" : "Live"}</span>;
