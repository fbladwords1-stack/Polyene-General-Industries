import { isDeepStrictEqual } from "node:util";

type Item = Record<string, unknown>;
/** The place number changes whenever a list is reordered, so it says nothing about the item itself. */
const bare = ({ order: _order, ...rest }: Item) => rest;
const same = (a: Item, b: Item) => isDeepStrictEqual(bare(a), bare(b));
const idOf = (i: Item) => (i.slug ? `${i.line ?? i.section ?? ""}/${i.slug}` : undefined);
const nameOf = (i: Item) => String(i.name ?? i.title ?? i.question ?? "");

/** Finds an item in a newer version of the list, even when it was edited or moved since. */
function find(list: Item[], item: Item): number {
  const exact = list.findIndex((x) => same(x, item));
  if (exact >= 0) return exact;
  const id = idOf(item);
  if (id) return list.findIndex((x) => idOf(x) === id);
  const name = nameOf(item);
  const hits = list.flatMap((x, i) => (nameOf(x) === name ? [i] : []));
  return hits.length === 1 ? hits[0] : list.length === 1 && !name ? 0 : -1;
}

/**
 * Takes back one change (before -> after) in the list as it is now. Later changes to other
 * items stay. Returns a message when the item can no longer be found.
 */
export function undoChange(before: Item[], after: Item[], now: Item[]): Item[] | string {
  const gone = before.filter((b) => !after.some((a) => same(a, b)));
  const came = after.filter((a) => !before.some((b) => same(a, b)));
  let next = [...now];

  if (!gone.length && !came.length) {
    // Only the order changed. Items added since stay behind the one they follow.
    let last = -1;
    const rank = new Map(now.map((x) => { const at = find(before, x); if (at >= 0) last = at; return [x, at >= 0 ? at : last + 0.5]; }));
    return next.sort((a, b) => rank.get(a)! - rank.get(b)!);
  }

  const paired = new Set<Item>();
  for (const old of gone) {
    const at = before.indexOf(old);
    const became = came.find((c) => !paired.has(c) && idOf(c) !== undefined && idOf(c) === idOf(old))
      ?? (before.length === after.length && came.includes(after[at]) && !paired.has(after[at]) ? after[at] : undefined);
    if (became) {
      paired.add(became);
      const place = find(next, became);
      if (place < 0) return "This item was changed or removed again later. Undo the newer change first.";
      next = next.map((x, i) => (i === place ? old : x));
      continue;
    }
    // It was deleted: back behind the item it followed.
    if (find(next, old) >= 0) continue;
    const neighbours = before.slice(0, at).reverse().map((x) => find(next, x)).find((i) => i >= 0);
    next.splice(neighbours === undefined ? 0 : neighbours + 1, 0, old);
  }
  for (const added of came) {
    if (paired.has(added)) continue;
    const place = find(next, added);
    if (place >= 0) next.splice(place, 1);
  }
  return next;
}
