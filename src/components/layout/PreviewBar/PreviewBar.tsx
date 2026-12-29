"use client";

import { usePathname } from "next/navigation";
import { Eye } from "lucide-react";
import styles from "./PreviewBar.module.css";

/** Tells the team that this page also shows what is not published yet. */
export function PreviewBar() {
  const path = usePathname();
  return (
    <form action={`/admin/preview/?to=${path}`} method="post" className={styles.bar} role="status">
      <Eye size={17} aria-hidden="true" />
      <p><strong>Preview</strong> Visitors do not see these changes yet.</p>
      <button type="submit">Leave preview</button>
    </form>
  );
}
