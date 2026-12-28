import { cookies } from "next/headers";
import { Sidebar } from "@/components/admin/Sidebar";
import { Tips } from "@/components/admin/Tips";
import { TopBar } from "@/components/admin/TopBar";
import s from "@/components/admin/admin.module.css";
import { requireUser } from "@/lib/admin/auth";
import { enquiryCounts } from "@/lib/admin/enquiries";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const admin = user.role === "admin";
  const small = (await cookies()).get("polyene_menu")?.value === "small";
  const fresh = admin ? (await enquiryCounts()).new ?? 0 : 0;
  return (
    <div className={s.shell}>
      <Sidebar name={user.name} email={user.email} admin={admin} fresh={fresh} small={small} />
      <div className={s.body}>
        <TopBar admin={admin} fresh={fresh} />
        <main className={s.main}>{children}</main>
      </div>
      <Tips />
    </div>
  );
}
