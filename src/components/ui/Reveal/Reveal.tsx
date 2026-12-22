import type { ElementType, ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  as?: ElementType;
  /** Kept for older call sites; every reveal now uses the shared rise. */
  variant?: "fade-up" | "mask";
  /** Position in a staggered group (0, 1, 2...). */
  index?: number;
  className?: string;
}

/** Marks a block for the site-wide MotionEngine: it rises and fades in once it scrolls into view. */
export function Reveal({ children, as: Tag = "div", index = 0, className }: RevealProps) {
  return (
    <Tag data-fx={String(Math.min(Math.max(index, 0), 4))} className={className}>
      {children}
    </Tag>
  );
}
