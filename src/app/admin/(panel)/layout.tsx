import { Sidebar } from "@/components/admin/Sidebar";
import s from "@/components/admin/admin.module.css";
import { requireUser } from "@/lib/admin/auth";
import { enquiryStats } from "@/lib/admin/enquiries";
import { collections } from "@/lib/admin/schema";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const admin = user.role === "admin";
  const fresh = admin ? (await enquiryStats()).fresh : 0;
  return (
    <div className={s.shell}>
      <Sidebar name={user.name} admin={admin} fresh={fresh} content={collections.filter((c) => c.key !== "site" && c.key !== "legal" && c.key !== "lines").map(({ key, label }) => ({ key, label }))} />
      <main className={s.main}>{children}</main>
    </div>
  );
}
