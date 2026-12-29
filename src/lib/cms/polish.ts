type Obj = Record<string, unknown>;
const NOTE = /\s*\[CLIENT TO[^\]]*\]/g;
/** An entry that says nothing without this text, such as a question with no answer yet, is left out. */
const MAIN = ["answer", "note", "body", "value"];
const GONE = Symbol("gone");

/**
 * Text as visitors may see it: notes such as "[CLIENT TO CONFIRM: ...]" stay in the admin,
 * and {reply} becomes the reply time from Contact details.
 */
export function polish<T>(value: T, reply: string): T {
  const walk = (v: unknown): unknown => {
    if (typeof v === "string") {
      const text = v.replace(NOTE, "");
      return text.trim() || !v.trim() ? text.replaceAll("{reply}", reply) : GONE;
    }
    if (Array.isArray(v)) {
      const kept = v.map(walk).filter((x) => x !== GONE);
      return v.length && !kept.length ? GONE : kept;
    }
    if (!v || typeof v !== "object") return v;
    const out: Obj = {};
    for (const [k, x] of Object.entries(v as Obj)) {
      const next = walk(x);
      if (next !== GONE) out[k] = next;
      else if (MAIN.includes(k)) return GONE;
      else out[k] = Array.isArray(x) ? [] : "";
    }
    return out;
  };
  const done = walk(value);
  return (done === GONE ? (Array.isArray(value) ? [] : value) : done) as T;
}
