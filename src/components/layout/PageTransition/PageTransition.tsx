"use client";

import { useEffect, type ReactNode } from "react";
import styles from "./PageTransition.module.css";

let hasMounted = false;

/**
 * Soft fade between routes. Skipped on the first page load so the LCP
 * element is never hidden, and skipped for reduced motion via CSS.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const animate = hasMounted;
  useEffect(() => {
    hasMounted = true;
  }, []);
  return <div className={animate ? styles.fade : undefined}>{children}</div>;
}
