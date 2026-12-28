import styles from "./RangeLines.module.css";

/** One wave length in drawing units; the wave slides by exactly this, so the loop has no seam. */
const WAVE = 80;
const BASE = 222;

type Kind = "can" | "tub" | "barrel";
interface Shape { kind: Kind; x: number; w: number; h: number; level: number }

/** Small to large. Generic outlines only, no product dimensions. */
const shapes: Shape[] = [
  { kind: "can", x: 40, w: 62, h: 92, level: 0.55 },
  { kind: "can", x: 132, w: 82, h: 120, level: 0.7 },
  { kind: "tub", x: 246, w: 92, h: 118, level: 0.5 },
  { kind: "can", x: 368, w: 96, h: 154, level: 0.62 },
  { kind: "barrel", x: 494, w: 98, h: 182, level: 0.74 },
];

const box = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;

function outline({ kind, x, w, h }: Shape) {
  const top = BASE - h;
  if (kind === "barrel") {
    const y = top + 8;
    return {
      top: y,
      body: box(x, y, w, BASE - y, 12),
      details: [box(x + 5, top, w - 10, 8, 3), `M${x} ${y + h * 0.3}H${x + w}`, `M${x} ${y + h * 0.64}H${x + w}`],
    };
  }
  if (kind === "tub") {
    const y = top + 14;
    return {
      top: y,
      body: `M${x + 3} ${y}H${x + w - 3}L${x + w - 9} ${BASE - 8}Q${x + w - 10} ${BASE} ${x + w - 18} ${BASE}H${x + 18}Q${x + 10} ${BASE} ${x + 9} ${BASE - 8}Z`,
      details: [box(x - 2, top, w + 4, 14, 4), `M${x + 6} ${y + 14}Q${x + w / 2} ${y + 62} ${x + w - 6} ${y + 14}`],
    };
  }
  const y = top + h * 0.2;
  const arch = (a: number, b: number, t: number) => `M${x + a} ${y}V${t + 9}Q${x + a} ${t} ${x + a + 9} ${t}H${x + b - 9}Q${x + b} ${t} ${x + b} ${t + 9}V${y}`;
  return {
    top: y,
    body: box(x, y, w, BASE - y, 10),
    details: [arch(w * 0.08, w * 0.56, top + 2), arch(w * 0.2, w * 0.45, top + 11), box(x + w * 0.64, top, w * 0.25, h * 0.2, 3), box(x + 9, y + 12, w - 18, BASE - y - 22, 6)],
  };
}

function wave(x: number, w: number, y: number) {
  let d = `M${x} ${y}`;
  for (let i = 0; i < Math.ceil(w / WAVE) + 1; i++) d += `q${WAVE / 4} -7 ${WAVE / 2} 0t${WAVE / 2} 0`;
  return `${d}V${BASE + 2}H${x}Z`;
}

/** Decorative: the range as line drawings that draw themselves, with liquid moving gently inside. */
export function RangeLines() {
  return (
    <svg className={styles.art} viewBox="0 0 611 290" preserveAspectRatio="xMaxYMid slice" aria-hidden="true" focusable="false">
      <path className={styles.ground} d={`M-400 ${BASE}H1000`} />
      {shapes.map((s, i) => {
        const o = outline(s);
        const id = `range-clip-${i}`;
        return (
          <g key={id} className={styles.item}>
            <clipPath id={id}><path d={o.body} /></clipPath>
            <g clipPath={`url(#${id})`}>
              <g className={styles.level}>
                <path className={styles.wave} d={wave(s.x, s.w, BASE - (BASE - o.top) * s.level)} />
              </g>
            </g>
            <path className={styles.line} pathLength={1} d={o.body} />
            {o.details.map((d) => <path key={d} className={`${styles.line} ${styles.fine}`} pathLength={1} d={d} />)}
          </g>
        );
      })}
    </svg>
  );
}
