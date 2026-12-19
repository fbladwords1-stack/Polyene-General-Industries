const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

/** 1415 -> "₹ 1,415" */
export function formatINR(value: number): string {
  return `₹ ${inr.format(value)}`;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-");
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

/** True when a string is still a content placeholder. */
export function isPlaceholder(value?: string): boolean {
  return !!value && value.includes("[CLIENT TO");
}

export function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
