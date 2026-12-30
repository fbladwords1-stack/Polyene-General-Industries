"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogOut, Menu, PanelLeftClose, PanelLeftOpen, X } from "lucide-react";
import { logout } from "@/app/admin/actions";
import { MENU, placeOf } from "@/lib/admin/menu";
import { cx } from "@/lib/utils";
import { Face } from "./Bits";
import s from "./admin.module.css";

interface Props { name: string; email: string; admin: boolean; fresh: number; small: boolean }

export function Sidebar({ name, email, admin, fresh, small: first }: Props) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  /** Only icons, on wide screens. The choice is kept in a cookie, so the page opens the right way at once. */
  const [small, setSmall] = useState(first);
  const fold = () => { document.cookie = `polyene_menu=${small ? "full" : "small"}; path=/admin; max-age=31536000; samesite=lax`; setSmall(!small); };
  const tip = (text: string) => (small ? { "data-tip": text, "data-side": "right" } : {});
  useEffect(() => setOpen(false), [path]);
  /** The place that was clicked lights up at once, before its page is ready. */
  const [going, setGoing] = useState<string>();
  /** Under the pointer: its page is loaded ahead, so the click opens it at once. */
  const [near, setNear] = useState<string>();
  useEffect(() => { setGoing(undefined); }, [path]);
  const now = going ?? placeOf(path).place.href;

  return (
    <header className={s.side} data-small={small}>
      <div className={s.brand}>
        <Link href="/admin/"><Image src="/images/polyene-logo.webp" alt="" width={36} height={34} priority /><span>Polyene<small>Website admin</small></span></Link>
        <button type="button" className={cx(s.btn, s.icon, s.menuButton)} aria-expanded={open} aria-controls="admin-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
        </button>
        <button type="button" className={s.foldMenu} aria-expanded={!small} aria-controls="admin-menu" aria-label={small ? "Expand menu" : "Collapse menu"} data-tip={small ? "Expand menu" : "Collapse menu"} data-side="right" onClick={fold}>
          {small ? <PanelLeftOpen size={15} aria-hidden="true" /> : <PanelLeftClose size={15} aria-hidden="true" />}
        </button>
      </div>
      <nav id="admin-menu" aria-label="Admin" className={s.menu} data-open={open}>
        {MENU.map((g) => (
          <div key={g.title}>
            <p className={s.menuTitle}><span>{g.title}</span></p>
            <ul role="list">
              {g.items.filter((i) => admin || !i.admin).map(({ href, label, icon: Icon }) => (
                <li key={href}>
                  <Link href={href} prefetch={near === href ? true : null} onPointerEnter={() => setNear(href)} onFocus={() => setNear(href)} onNavigate={() => { if (href !== path) setGoing(href); }} aria-current={href === now ? "page" : undefined} {...tip(label)}>
                    <span className={s.glyph}><Icon size={16} strokeWidth={1.8} aria-hidden="true" /></span><span className={s.menuLabel}>{label}</span>
                    {label === "Enquiries" && fresh > 0 && <span className={s.count}>{fresh}<span className="visually-hidden"> new</span></span>}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className={s.who}>
          <span {...tip(`${name}, ${email}`)}><Face name={name} /></span>
          <p><strong>{name}</strong><small>{email}</small></p>
          <form action={logout}><button type="submit" className={cx(s.btn, s.icon)} aria-label="Sign out" data-tip="Sign out" data-side={small ? "right" : undefined}><LogOut size={16} aria-hidden="true" /></button></form>
        </div>
      </nav>
    </header>
  );
}
