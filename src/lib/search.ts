/** Search used by the website and the admin. It knows sizes, small spelling mistakes and other names. No imports, so it runs anywhere. */
export interface Doc {
  label: string;
  type?: string;
  meta?: string;
  summary?: string;
  /** Searched too, but counts least. */
  text?: string;
}
/** Another name people use: "drum" means "Barrel". */
export interface OtherName { word: string; means: string }
export interface Found<T> {
  /** Best match first. */
  hits: { item: T; score: number }[];
  /** Filled when nothing matches, or the size does not exist: the items that come closest. */
  near: T[];
  /** The words as they were understood, when a spelling was corrected. */
  fixed?: string;
  /** Finds the matching words in a text. */
  mark: RegExp | null;
}

const LITRE = /(\d+(?:\.\d+)?)[\s-]*(?:litres?|liters?|litr|lite|lit|li|ltrs?|lts?|l)\b/g;
const SIZE = /^\d+(?:\.\d+)?l$/;
/** Words that say nothing about what is wanted. */
const FILLER = new Set("a an and are at do for from have how i in is me my need of on or please the to want we what which with you your".split(" "));

const plain = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
/** One form for one and many: cans and can, boxes and box, batteries and battery. */
const stem = (w: string) => (w.length < 4 || /\d|ss$/.test(w) ? w : w.replace(/ies$/, "y").replace(/(x|ch|sh)es$/, "$1").replace(/s$/, ""));
/** Splits a text into words. "20 L", "20ltr" and "20 litres" all become "20l", and "500 ml" becomes "0.5l". */
const split = (s: string) => plain(s)
  .replace(/(\d),(?=\d{3})/g, "$1")
  .replace(/(\d+(?:\.\d+)?)\s*ml\b/g, (_, n: string) => `${Number(n) / 1000}l`)
  .replace(LITRE, (_, n: string) => ` ${Number(n)}l `)
  .split(/[^a-z0-9.]+/).map((w) => w.replace(/^\.+|\.+$/g, "")).filter(Boolean);

/** Letters to change, add, remove or swap to get from one word to the other. Stops counting above the limit. */
function distance(a: string, b: string, limit: number): number {
  if (Math.abs(a.length - b.length) > limit) return limit + 1;
  let before: number[] = [], last = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(last[j] + 1, row[j - 1] + 1, last[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], before[j - 2] + 1);
    }
    if (Math.min(...row) > limit) return limit + 1;
    before = last; last = row;
  }
  return last[b.length];
}

interface Part { words: string[]; joined: string[]; whole: number; start: number }
const partOf = (s: string | undefined, whole: number, start: number): Part => {
  const words = split(s ?? "").map(stem);
  // "Jerry Can" is also found as "jerrycan".
  return { words, whole, start, joined: words.slice(1).flatMap((w, i) => (SIZE.test(w) || SIZE.test(words[i]) ? [] : [words[i] + w])) };
};

function rate(parts: Part[], t: string): number {
  for (const { words, joined, whole, start } of parts) {
    if (words.includes(t) || (/^\d/.test(t) && words.includes(`${t}l`))) return whole;
    if (joined.includes(t)) return whole * 0.9;
    if (t.length > 1 || start > 2) {
      if (words.some((w) => w.startsWith(t))) return start;
      if (t.length > 3 && joined.some((w) => w.startsWith(t))) return start * 0.9;
    }
    if (whole === 10 && t.length > 3 && words.some((w) => w.includes(t))) return 5;
  }
  return 0;
}

export function createSearch<T extends Doc>(items: T[], names: OtherName[] = []): (q: string) => Found<T> {
  const docs = items.map((item) => ({ item, parts: [partOf(item.label, 10, 7), partOf(`${item.meta ?? ""} ${item.type ?? ""}`, 5, 4), partOf(item.summary, 3, 2), partOf(item.text, 1.5, 1)] }));
  const others = names.map((n) => ({ from: split(n.word).map(stem), to: split(n.means).map(stem) })).filter((n) => n.from.length && n.to.length);

  // Every known word with its usual spelling. Words from titles are the better guess for a wrong spelling.
  const known = new Map<string, { shown: string; far: number }>(), pairs = new Map<string, [string, string]>();
  const learn = (text: string | undefined, far: number) => {
    const raw = split(text ?? "");
    raw.forEach((w, i) => {
      for (const x of i && !SIZE.test(w) && !SIZE.test(raw[i - 1]) && !far ? [w, raw[i - 1] + w] : [w]) {
        const k = stem(x), old = known.get(k);
        if (x !== w) pairs.set(k, [stem(raw[i - 1]), stem(w)]);
        if (!old || far < old.far || (far === old.far && x.length < old.shown.length)) known.set(k, { shown: x, far });
      }
    });
  };
  for (const { item } of docs) { learn(item.label, 0); learn(item.meta, 0.2); learn(item.summary, 0.5); learn(item.text, 0.5); }
  for (const n of names) { learn(n.word, 0.2); learn(n.means, 0); }
  const every = [...known.keys()];

  const correct = (w: string): string | undefined => {
    if (w.length < 4 || /\d/.test(w) || every.some((k) => k.startsWith(w) || (w.length > 3 && !known.get(k)!.far && k.includes(w)))) return undefined;
    const limit = w.length > 7 ? 2 : 1;
    let best: string | undefined, least = limit + 0.6;
    for (const k of every) {
      if (k.length < 4 || (k[0] !== w[0] && w.length < 5)) continue;
      const d = distance(w, k, limit) + known.get(k)!.far;
      if (d < least) { least = d; best = k; }
    }
    return best;
  };

  return (q) => {
    const raw = split(q.slice(0, 100)), useful = raw.filter((w) => !FILLER.has(w)), asked = useful.length ? useful : raw;
    if (!asked.length) return { hits: [], near: [], mark: null };
    let changed = false;
    const shown: string[] = [], terms: string[] = [];
    for (const w of asked) {
      const better = correct(stem(w));
      if (better) changed = true;
      terms.push(better ?? stem(w));
      shown.push(better ? known.get(better)!.shown : w.replace(/^([\d.]+)l$/, "$1 L"));
    }

    // The same wish in other words: "drum" also as "barrel", "poly sharps" also as "polysharps".
    const ways = [terms];
    for (let i = 1; i < terms.length; i++) {
      const one = terms[i - 1] + terms[i];
      if (known.has(one)) ways.push([...terms.slice(0, i - 1), one, ...terms.slice(i + 1)]);
    }
    if (terms.some((t) => pairs.has(t))) ways.push(terms.flatMap((t) => pairs.get(t) ?? [t]));
    for (let at = 0; at < ways.length && ways.length < 12; at++) {
      for (const { from, to } of others) {
        const words = ways[at];
        for (let i = 0; i + from.length <= words.length; i++) {
          const fits = from.every((f, n) => words[i + n] === f || (i + n === words.length - 1 && (n > 0 || words[i + n].length > 2) && f.startsWith(words[i + n])));
          const next = fits ? [...words.slice(0, i), ...to.filter((x) => !words.includes(x)), ...words.slice(i + from.length)] : [];
          if (next.length && !ways.some((w) => w.join(" ") === next.join(" "))) { ways.push(next); break; }
        }
      }
    }

    const hits: Found<T>["hits"] = [];
    for (const { item, parts } of docs) {
      let top = 0;
      ways.forEach((words, way) => {
        let sum = 0;
        for (const t of words) { const r = rate(parts, t); if (!r) return; sum += r; }
        const label = parts[0].words;
        let score = sum / words.length;
        if (words.every((t) => label.includes(t))) score += words.length === label.length ? 5 : 1;
        if (label[0]?.startsWith(words[0])) score += 0.5;
        top = Math.max(top, way ? score * 0.9 : score);
      });
      if (top) hits.push({ item, score: top });
    }
    hits.sort((a, b) => b.score - a.score);

    let near: T[] = [];
    // A size that does not exist may still be written in some text. The nearest size helps more.
    if (!hits.length || (hits[0].score < 4 && terms.some((t) => SIZE.test(t)))) {
      near = docs.map(({ item, parts }) => {
        let score = 0;
        for (const words of ways) {
          score = Math.max(score, words.reduce((sum, t) => {
            if (!SIZE.test(t)) return sum + (t.length > 2 ? rate(parts, t) : 0);
            // The nearest size counts most.
            const n = parseFloat(t), sizes = parts[0].words.filter((w) => SIZE.test(w)).map(parseFloat);
            return sum + Math.max(0, ...sizes.map((x) => 6 * (Math.min(n, x) / Math.max(n, x))));
          }, 0));
        }
        return { item, score };
      }).filter((x) => x.score >= 3).sort((a, b) => b.score - a.score).map((x) => x.item);
    }

    const all = [...new Set(ways.flat())].sort((a, b) => b.length - a.length).map((t) => {
      if (SIZE.test(t)) return `${t.slice(0, -1).replace(".", "\\.")}\\s*l(?:it(?:re|er)s?)?\\b`;
      const w = t.replace(/\./g, "\\.");
      return t.length > 5 ? [...w].join("[\\s-]?") : w;
    });
    return { hits, near, fixed: changed ? shown.join(" ") : undefined, mark: new RegExp(`((?<![a-z0-9.])(?:${all.join("|")}))`, "gi") };
  };
}
