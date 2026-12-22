"use client";

import { useEffect, useLayoutEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";

/**
 * On any page whose hero is marked data-under-nav (home and every photo banner) the
 * header floats over the photo (transparent, light text) and turns solid once the page
 * scrolls. Elsewhere it is the normal sticky header. Class names come from the server component.
 */
export function HeaderFrame({ base, overlay, solid, children }: { base: string; overlay: string; solid: string; children: ReactNode }) {
  const path = usePathname();
  const [home, setHome] = useState(path === "/");
  const [scrolled, setScrolled] = useState(false);

  // Re-check after every navigation: does this page start with a photo hero?
  useLayoutEffect(() => { setHome(Boolean(document.querySelector("[data-under-nav]"))); }, [path]);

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
