import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "@/lib/utils";
import styles from "./Button.module.css";

/** outline: light backgrounds (menu button style). ghost: photos and navy backgrounds (hero button style). */
type Variant = "outline" | "ghost";

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  size?: "md" | "lg";
  className?: string;
}

type LinkProps = BaseProps & { href: string; external?: boolean };
type NativeProps = BaseProps & { href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>;

function Arrow() {
  return (
    <span className={styles.arrow} aria-hidden="true">
      <svg viewBox="0 0 16 16" width="16" height="16" fill="none">
        <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

/** The site has two button styles, both see-through with a thin outline and an optional arrow chip. */
export function Button(props: LinkProps | NativeProps) {
  const { children, variant = "outline", arrow = false, size = "md", className } = props;
  const classes = cx(styles.button, styles[variant], styles[size], arrow && styles.withArrow, className);
  const content = (
    <>
      <span className={styles.label}>{children}</span>
      {arrow && <Arrow />}
    </>
  );

  if (typeof props.href === "string") {
    const { href, external } = props as LinkProps;
    if (external) {
      return (
        <a className={classes} data-press="" href={href} target="_blank" rel="noopener noreferrer">
          {content}
        </a>
      );
    }
    return (
      <Link className={classes} data-press="" href={href}>
        {content}
      </Link>
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { variant: _v, arrow: _a, size: _s, className: _c, children: _ch, ...rest } = props as NativeProps;
  return (
    <button className={classes} data-press="" type={rest.type ?? "button"} {...rest}>
      {content}
    </button>
  );
}
