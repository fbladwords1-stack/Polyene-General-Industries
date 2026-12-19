import type { ReactNode } from "react";
import { cx } from "@/lib/utils";
import styles from "./Badge.module.css";

interface BadgeProps {
  children: ReactNode;
  tone?: "neutral" | "primary" | "success" | "warning";
}

export function Badge({ children, tone = "neutral" }: BadgeProps) {
  return <span className={cx(styles.badge, styles[tone])}>{children}</span>;
}
