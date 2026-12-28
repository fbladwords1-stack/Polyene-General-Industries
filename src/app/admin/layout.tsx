import type { Metadata } from "next";

export const metadata: Metadata = { title: { default: "Polyene admin", template: "%s | Polyene admin" }, robots: { index: false, follow: false } };
/** Always fresh and never cached: these pages depend on who is signed in. */
export const dynamic = "force-dynamic";

export default function AdminRoot({ children }: { children: React.ReactNode }) {
  return children;
}
