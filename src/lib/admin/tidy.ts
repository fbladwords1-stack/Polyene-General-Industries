/** Kind of field the text goes into. "line" is a single line, "list" has one point per line. */
export type Kind = "line" | "text" | "list" | "paragraphs";

/** Links, emails and web addresses stay as they are. */
const ADDRESS = /@|:\/\/|^www\.|\.(com|in|org|net|co|io|pdf|jpg|png|webp)(\W|$)/;

/** Adds the space people forget after a full stop or comma. Numbers, codes and names such as 0.5 L or P.K. stay. */
const gaps = (word: string) =>
  ADDRESS.test(word) ? word : word
    .replace(/([a-z][)"'”’]?[.!?])(?=["'“‘(]?[A-Z])/g, "$1 ")
    .replace(/([a-z]{2}[)"'”’]?[,;])(?=["'“‘(]?[A-Za-z])/g, "$1 ");

const cleanLine = (line: string) =>
  line.replace(/\s+/g, " ").trim().split(" ").map(gaps).join(" ").replace(/([a-zA-Z0-9)]) +([,.;!?])(?= |$)/g, "$1$2").replace(/([a-zA-Z)]) +,(?=[A-Za-z])/g, "$1, ");

/** Lines cut in the middle of a sentence, as in text copied from a PDF, are joined again. */
const joinCut = (lines: string[]) =>
  lines.reduce<string[]>((out, line) => {
    const last = out[out.length - 1];
    if (last && line && /[a-z,]$/.test(last) && /^[a-z]/.test(line)) out[out.length - 1] = `${last} ${line}`;
    else out.push(line);
    return out;
  }, []);

/** Cleans pasted text. It changes spaces, line breaks and bullets only, never a word. */
export function tidy(raw: string, kind: Kind): string[] {
  const lines = raw.replace(/\r\n?|[\u2028\u2029\v]/g, "\n").replace(/[\u200b-\u200d\u2060\ufeff\u00ad]/g, "").split("\n").map(cleanLine);
  if (kind === "line") return [lines.filter(Boolean).join(" ")];
  if (kind === "list") return [lines.map((l) => l.replace(/^[•·▪◦‣●*-]\s+/, "")).filter(Boolean).join("\n")];
  const joined = joinCut(lines);
  if (kind === "paragraphs") return joined.filter(Boolean);
  return [joined.join("\n").replace(/\n{3,}/g, "\n\n").trim()];
}
