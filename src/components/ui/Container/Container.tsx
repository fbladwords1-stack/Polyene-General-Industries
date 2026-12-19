import type { ElementType, ReactNode } from "react";
import { cx } from "@/lib/utils";
import styles from "./Container.module.css";

interface ContainerProps {
  children: ReactNode;
  as?: ElementType;
  size?: "default" | "narrow" | "wide";
  className?: string;
}

export function Container({ children, as: Tag = "div", size = "default", className }: ContainerProps) {
  return <Tag className={cx(styles.container, styles[size], className)}>{children}</Tag>;
}
