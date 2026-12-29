"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, ExternalLink } from "lucide-react";
import { placeOf } from "@/lib/admin/menu";
import { cx } from "@/lib/utils";
import { TopSearch } from "./LiveSearch";
import s from "./admin.module.css";

/** Where you are, search, new enquiries and the way to the website. */
export function TopBar({ admin, fresh }: { admin: boolean; fresh: number }) {
  const { group, place } = placeOf(usePathname());
  const Icon = place.icon;
  return (
    <div className={s.top} data-home={place.href === "/admin/" || undefined}>
      <p className={s.crumb}><span>{group}</span><span aria-hidden="true">/</span><strong><Icon size={17} strokeWidth={1.8} aria-hidden="true" />{place.label}</strong></p>
      <TopSearch />
      {admin && (
        <Link href="/admin/enquiries/?status=new" className={cx(s.btn, s.icon, s.bell)} aria-label={`New enquiries: ${fresh}`} data-tip="New enquiries"><Bell size={17} aria-hidden="true" />{fresh > 0 && <span>{fresh > 99 ? "99+" : fresh}</span>}</Link>
      )}
      <a href="/" target="_blank" className={cx(s.btn, s.site)}><ExternalLink size={16} aria-hidden="true" /><span>View website</span></a>
    </div>
  );
}
