import styles from "./LineArt.module.css";

/** Decorative thin rings, like stacked barrel hoops. They draw once when the card scrolls in, then stay still. */
export function LineArt({ className }: { className?: string }) {
  return (
    <svg className={`${styles.art} ${className ?? ""}`} viewBox="0 0 220 200" aria-hidden="true" focusable="false">
      {[40, 70, 100, 130, 160].map((y) => <ellipse key={y} cx="110" cy={y} rx="104" ry="34" pathLength={1} className={styles.ring} />)}
    </svg>
  );
}
