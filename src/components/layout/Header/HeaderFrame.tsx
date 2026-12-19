"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";

/**
 * On the home page the header floats over the full-screen hero (transparent,
 * light text) and turns solid once the page scrolls. Elsewhere it is the
 * normal sticky header. Class names come from the server component.
 */
export function HeaderFrame({ base, overlay, solid, children }: { base: string; overlay: string; solid: string; children: ReactNode }) {
  const home = usePathname() === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!home) return;
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [home]);

  const cls = [base, home && overlay, home && scrolled && solid].filter(Boolean).join(" ");
  return <header className={cls}>{children}</header>;
}
