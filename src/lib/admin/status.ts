/** Steps of an enquiry. Shared by the server and the browser. */
export const STATUSES = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "quoted", label: "Quoted" },
  { value: "ordered", label: "Ordered" },
  { value: "closed", label: "Closed" },
] as const;
export type Status = (typeof STATUSES)[number]["value"];
export const isStatus = (v: unknown): v is Status => STATUSES.some((s) => s.value === v);

const when = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });
const day = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" });
export const formatDay = (d: Date | string) => day.format(new Date(d));
export const formatWhen = (d: Date | string) => when.format(new Date(d));
