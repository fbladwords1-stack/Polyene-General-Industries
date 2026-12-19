import type { ArtKind } from "@/types";
import { cx } from "@/lib/utils";
import styles from "./ProductArt.module.css";

/**
 * Neutral line illustrations used until client photography arrives.
 * Deliberately generic: no real dimensions or construction details.
 */
const shapes: Record<ArtKind, React.ReactNode> = {
  jerrycan: (
    <g>
      <rect x="54" y="56" width="92" height="112" rx="14" className={styles.body} />
      <rect x="62" y="34" width="24" height="24" rx="4" className={styles.cap} />
      <path d="M96 56V44a8 8 0 0 1 8-8h28a8 8 0 0 1 8 8v12" className={styles.stroke} />
      <path d="M106 56v-8h24v8" className={styles.stroke} />
      <path d="M68 92h64M68 112h64M68 132h64" className={styles.rib} />
    </g>
  ),
  "jerrycan-stack": (
    <g>
      <rect x="70" y="40" width="84" height="104" rx="10" className={styles.ghost} />
      <rect x="46" y="62" width="88" height="108" rx="10" className={styles.body} />
      <rect x="56" y="48" width="22" height="16" rx="3" className={styles.cap} />
      <rect x="88" y="74" width="36" height="12" rx="6" className={styles.hole} />
      <path d="M58 106h64M58 124h64M58 142h64" className={styles.rib} />
    </g>
  ),
  "jerrycan-rect": (
    <g>
      <rect x="66" y="58" width="68" height="112" rx="10" className={styles.body} />
      <rect x="74" y="40" width="20" height="20" rx="3" className={styles.cap} />
      <rect x="102" y="70" width="20" height="30" rx="8" className={styles.hole} />
      <path d="M76 120h48M76 138h48" className={styles.rib} />
    </g>
  ),
  barrel: (
    <g>
      <path d="M56 50c0-8 88-8 88 0v116c0 8-88 8-88 0Z" className={styles.body} />
      <ellipse cx="100" cy="50" rx="44" ry="8" className={styles.top} />
      <path d="M56 70c0 8 88 8 88 0M56 146c0 8 88 8 88 0" className={styles.ring} />
      <rect x="70" y="42" width="14" height="8" rx="2" className={styles.cap} />
      <rect x="116" y="42" width="14" height="8" rx="2" className={styles.cap} />
    </g>
  ),
  widemouth: (
    <g>
      <rect x="52" y="76" width="96" height="94" rx="14" className={styles.body} />
      <rect x="58" y="56" width="84" height="22" rx="5" className={styles.cap} />
      <path d="M58 66c-14 0-18-30 42-30s56 30 42 30" className={styles.stroke} />
      <path d="M64 108h72M64 130h72" className={styles.rib} />
    </g>
  ),
  sharps: (
    <g>
      <path d="M56 84h88v78a8 8 0 0 1-8 8H64a8 8 0 0 1-8-8Z" className={styles.body} />
      <path d="M50 66h100l-6 18H56Z" className={styles.cap} />
      <rect x="82" y="72" width="36" height="6" rx="3" className={styles.hole} />
      <circle cx="100" cy="124" r="14" className={styles.stroke} />
      <circle cx="100" cy="112" r="5" className={styles.dot} />
      <circle cx="89" cy="131" r="5" className={styles.dot} />
      <circle cx="111" cy="131" r="5" className={styles.dot} />
    </g>
  ),
  chute: (
    <g>
      <path d="M70 28h60l-10 30H80Z" className={styles.cap} />
      <path d="M80 58h40l-4 30H84Z" className={styles.body} />
      <path d="M84 88h32l-3 30H87Z" className={styles.body} />
      <path d="M87 118h26l-3 30H90Z" className={styles.body} />
      <path d="M90 148h20l-2 24H92Z" className={styles.body} />
      <path d="M40 176h120" className={styles.rib} />
    </g>
  ),
  float: (
    <g>
      <path d="M40 112 100 84l60 28-60 28Z" className={styles.top} />
      <path d="M40 112v24l60 28v-24Z" className={styles.body} />
      <path d="M160 112v24l-60 28v-24Z" className={styles.ghost} />
      <path d="M70 98l60 28M130 98l-60 28" className={styles.rib} />
      <path d="M24 170c16-8 32 8 48 0s32 8 48 0 32 8 56 0" className={styles.wave} />
    </g>
  ),
  closure: (
    <g>
      <rect x="62" y="96" width="76" height="58" rx="10" className={styles.body} />
      <path d="M70 96V84h60v12" className={styles.cap} />
      <path d="M100 84V58l34-16 6 10-30 14v18" className={styles.stroke} />
      <path d="M74 114v24M88 114v24M102 114v24M116 114v24M130 114v24" className={styles.rib} />
    </g>
  ),
  factory: (
    <g>
      <path d="M30 168V98l36 20V98l36 20V98l36 20V70h22v98Z" className={styles.body} />
      <rect x="140" y="44" width="14" height="26" className={styles.cap} />
      <path d="M48 140h20M84 140h20M120 140h20" className={styles.rib} />
      <path d="M20 168h160" className={styles.stroke} />
    </g>
  ),
};

interface ProductArtProps {
  kind: ArtKind;
  tone?: "light" | "dark";
  className?: string;
  label?: string;
}

export function ProductArt({ kind, tone = "light", className, label }: ProductArtProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={cx(styles.art, styles[tone], className)}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      {shapes[kind]}
    </svg>
  );
}
