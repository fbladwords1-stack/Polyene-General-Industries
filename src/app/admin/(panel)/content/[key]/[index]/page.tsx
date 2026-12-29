import { notFound } from "next/navigation";
import { requireUser } from "@/lib/admin/auth";
import { collectionDef } from "@/lib/admin/schema";
import { EditScreen } from "../EditScreen";

export const metadata = { title: "Edit" };

export default async function ItemPage({ params, searchParams }: { params: Promise<{ key: string; index: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireUser();
  const [{ key, index }, q] = await Promise.all([params, searchParams]);
  const one = (v: unknown) => (typeof v === "string" && /^[\w.-]{1,120}$/.test(v) ? v : undefined);
  const def = collectionDef(key);
  if (!def || !/^(new|\d{1,4})$/.test(index) || (index === "new" && !def.editable)) notFound();
  return <EditScreen def={def} index={index === "new" ? -1 : Number(index)} section={one(q.s)} line={one(q.line)} copy={index === "new" && /^\d{1,4}$/.test(String(q.copy)) ? Number(q.copy) : undefined} />;
}
