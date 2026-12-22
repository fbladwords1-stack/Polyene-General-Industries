import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, Phone, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { getProductLines, getSiteSettings } from "@/lib/cms/fetchers";
import { aboutNav, legalNav, resourcesNav } from "@/lib/constants";
import { isPlaceholder } from "@/lib/utils";
import styles from "./Footer.module.css";

/** Dark footer with an orange glow: talk panel, link columns split by thin rules, then a giant wordmark. */
export async function Footer() {
  const [lines, s] = await Promise.all([getProductLines(), getSiteSettings()]);
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <span className={styles.glow} aria-hidden="true" />
      <Container className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.talk}>
            <Logo tone="light" />
            <p className={styles.big}>Let&apos;s talk about your next order.</p>
            <p className={styles.note}>Questions about sizes, prices or delivery? Our team is happy to help.</p>
            <Link href="/request-a-quote/" className={styles.cta}>
              Request a Quote
              <span className={styles.ctaArrow} aria-hidden="true"><ArrowRight size={16} /></span>
            </Link>
          </div>

          <nav aria-label="Product lines" className={styles.col}>
            <h2 className={styles.colTitle}>Products</h2>
            <ul role="list">
              {lines.map((l) => (<li key={l.slug}><Link href={`/products/${l.slug}/`}>{l.name}</Link></li>))}
            </ul>
          </nav>

          <nav aria-label="Company" className={styles.col}>
            <h2 className={styles.colTitle}>Company</h2>
            <ul role="list">
              {aboutNav.slice(0, 5).map((l) => (<li key={l.href}><Link href={l.href}>{l.label}</Link></li>))}
              <li><Link href="/industries/">Industries</Link></li>
              {resourcesNav.slice(0, 2).map((l) => (<li key={l.href}><Link href={l.href}>{l.label}</Link></li>))}
            </ul>
          </nav>

          <div className={styles.col}>
            <h2 className={styles.colTitle}>Contact info</h2>
            <ul role="list" className={styles.contactList}>
              <li>
                <MapPin size={16} aria-hidden="true" className={styles.icon} />
                <address className={styles.address}>
                  {s.legalName}, {s.address.street}, {s.address.locality}, {s.address.city} {s.address.postalCode}
                </address>
              </li>
              {!isPlaceholder(s.phone) && (
                <li><Phone size={16} aria-hidden="true" className={styles.icon} /><a href={`tel:${s.phone.replace(/\s/g, "")}`}>{s.phone}</a></li>
              )}
              {!isPlaceholder(s.email) && (
                <li><Mail size={16} aria-hidden="true" className={styles.icon} /><a href={`mailto:${s.email}`}>{s.email}</a></li>
              )}
              <li><ArrowRight size={16} aria-hidden="true" className={styles.icon} /><Link href="/contact/">Contact page and map</Link></li>
            </ul>
            <a href={s.indiamartUrl} target="_blank" rel="noopener noreferrer" className={styles.store}>
              Buy on our IndiaMART store <ArrowUpRight size={14} aria-hidden="true" />
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© {year} {s.legalName}. HDPE blow moulding in Chennai since {s.foundingYear}.</p>
          <ul role="list" className={styles.legal}>
            {legalNav.map((l) => (<li key={l.href}><Link href={l.href}>{l.label}</Link></li>))}
          </ul>
        </div>

        {/* Large wordmark; letters climb in one after another as it scrolls into view (MotionEngine, decorative). */}
        <div className={styles.wordWrap} aria-hidden="true">
          <p className={styles.wordmark} data-stagger="rise">
            {"POLYENE".split("").map((c, i) => <span key={i} className={styles.letter}>{c}</span>)}
          </p>
        </div>
      </Container>
    </footer>
  );
}
