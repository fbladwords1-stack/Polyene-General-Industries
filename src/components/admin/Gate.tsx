import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Tips } from "./Tips";
import s from "./admin.module.css";

/** Sign-in screens: the form on the left, a product photo on the right. */
export function Gate({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <main className={s.gate}>
      <div className={s.gateForm}>
        <Link href="/" className={s.gateLogo}>
          <Image src="/images/polyene-logo.webp" alt="" width={44} height={42} priority />
          <span>Polyene General Industries<small>Website admin</small></span>
        </Link>
        <div className={s.gateBody}>
          <div><h1>{title}</h1><p className={s.muted}>{text}</p></div>
          {children}
        </div>
        <Link href="/" className={s.back}><ArrowLeft size={16} aria-hidden="true" />Back to the website</Link>
      </div>
      <div className={s.gatePhoto}>
        <Image src="/images/products/polylring-front-photo.jpg" alt="" fill priority sizes="(min-width: 64em) 58vw, 1px" />
        <div>
          <p>One place for the whole website</p>
          <ul role="list"><li>Products and categories</li><li>Pages and news</li><li>Quotes and enquiries</li></ul>
        </div>
      </div>
      <Tips />
    </main>
  );
}
