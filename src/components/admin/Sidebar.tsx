"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Award, Building2, CircleHelp, Download, Factory, FileText, History, House, Inbox, Landmark, Layers, LayoutDashboard, LogOut, Menu, Newspaper, Package, Phone, Scale, UserRound, Users, X } from "lucide-react";
import { logout } from "@/app/admin/actions";
import { cx } from "@/lib/utils";
import s from "./admin.module.css";

const icons = {
  site: House, products: Package, lines: Layers, industries: Factory, news: Newspaper, milestones: Landmark, awards: Award,
  clients: Building2, faqs: CircleHelp, downloads: Download, pages: FileText, legal: Scale, settings: Phone,
};

interface Props { name: string; admin: boolean; fresh: number; content: { key: keyof typeof icons; label: string }[] }

export function Sidebar({ name, admin, fresh, content }: Props) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);

  const link = (href: string, label: string, Icon: typeof Menu, count = 0) => (
    <li key={href}>
      <Link href={href} aria-current={(href === "/admin/" ? path === href : path.startsWith(href)) ? "page" : undefined}>
        <Icon size={17} strokeWidth={1.9} aria-hidden="true" />{label}
        {count > 0 && <span className={s.count}>{count}<span className="visually-hidden"> new</span></span>}
      </Link>
    </li>
  );
  return (
    <header className={s.side}>
      <div className={s.brand}>
        <Link href="/admin/">Polyene<small>Website admin</small></Link>
        <button type="button" className={cx(s.btn, s.icon, s.menuButton)} aria-expanded={open} aria-controls="admin-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
        </button>
      </div>
      <nav id="admin-menu" aria-label="Admin" className={s.menu} data-open={open}>
        <ul role="list">
          {link("/admin/", "Dashboard", LayoutDashboard)}
          {admin && link("/admin/enquiries/", "Enquiries", Inbox, fresh)}
        </ul>
        <div>
          <p className={s.menuTitle}>Website content</p>
          <ul role="list">{content.map((c) => link(`/admin/content/${c.key}/`, c.label, icons[c.key]))}</ul>
        </div>
        <div>
          <p className={s.menuTitle}>Manage</p>
          <ul role="list">
            {link("/admin/history/", "History", History)}
            {admin && link("/admin/users/", "Team accounts", Users)}
            {link("/admin/account/", "My password", UserRound)}
          </ul>
        </div>
        <div className={s.who}>
          <p>Signed in as {name}</p>
          <form action={logout}><button type="submit" className={s.btn}><LogOut size={16} aria-hidden="true" />Sign out</button></form>
        </div>
      </nav>
    </header>
  );
}
