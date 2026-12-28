"use client";

import s from "@/components/admin/admin.module.css";

export default function AdminError({ reset }: { reset: () => void }) {
  return (
    <div className={s.gate}>
      <div className={s.panel}>
        <h1>This page could not load</h1>
        <p>The database did not answer. The website itself keeps working. Please try again in a moment.</p>
        <div><button type="button" className={s.btn} onClick={reset}>Try again</button></div>
      </div>
    </div>
  );
}
