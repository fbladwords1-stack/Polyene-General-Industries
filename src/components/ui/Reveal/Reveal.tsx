"use client";

import type { ElementType, ReactNode } from "react";
import { useInView } from "@/lib/hooks/useInView";
import { cx } from "@/lib/utils";
import styles from "./Reveal.module.css";

interface RevealProps {
  children: ReactNode;
  as?: ElementType;
  variant?: "fade-up" | "mask";
  /** Position in a staggered group (0, 1, 2...). */
  index?: number;
  className?: string;
}

/** Plays a one-time CSS reveal when the element enters the viewport. */
export function Reveal({ children, as: Tag = "div", variant = "fade-up", index = 0, className }: RevealProps) {
  const { ref, inView } = useInView<HTMLElement>();
  const i = Math.min(Math.max(index, 0), 7);
  if (variant === "mask") {
    return (
      <Tag ref={ref} data-reveal="" className={cx(styles.mask, inView && styles.visible, className)} data-i={i}>
        <span className={styles.maskInner}>{children}</span>
      </Tag>
    );
  }
  return (
    <Tag ref={ref} data-reveal="" className={cx(styles.fadeUp, inView && styles.visible, className)} data-i={i}>
      {children}
    </Tag>
  );
}
