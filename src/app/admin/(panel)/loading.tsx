import s from "@/components/admin/admin.module.css";

/** Shown at once after a click, until the page is ready. */
export default function Loading() {
  return (
    <div className={s.wait} role="status">
      <span className="visually-hidden">Loading</span>
      <i /><i /><i /><i /><i />
    </div>
  );
}
