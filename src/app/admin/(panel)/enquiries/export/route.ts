import type { NextRequest } from "next/server";
import { requireUser } from "@/lib/admin/auth";
import { allEnquiries } from "@/lib/admin/enquiries";
import { formatWhen } from "@/lib/admin/status";

/** A cell starting with = + - @ would run as a formula in Excel, so it is marked as text. */
const cell = (v: unknown) => {
  const t = String(v ?? "");
  return `"${(/^[=+\-@\t\r]/.test(t) ? `'${t}` : t).replace(/"/g, '""')}"`;
};

export async function GET(request: NextRequest) {
  await requireUser("admin");
  const p = request.nextUrl.searchParams;
  const rows = await allEnquiries({ q: p.get("q") ?? "", status: p.get("status") ?? "", type: p.get("type") ?? "" });
  const lines = [
    ["Number", "Received", "Type", "Status", "Name", "Company", "Phone", "Email", "City", "Product", "Quantity", "Message"],
    ...rows.map((e) => [e.id, formatWhen(e.created_at), e.type === "quote" ? "Quote" : "Contact", e.status, e.name, e.company, e.phone, e.email, e.city, e.product, e.quantity, e.message]),
  ];
  // The mark at the start tells Excel the file is UTF-8.
  return new Response("\uFEFF" + lines.map((l) => l.map(cell).join(",")).join("\r\n"), {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="polyene-enquiries.csv"', "Cache-Control": "no-store" },
  });
}
