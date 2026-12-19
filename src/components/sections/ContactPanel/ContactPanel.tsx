import { ContactForm } from "@/components/forms/ContactForm";
import { Container } from "@/components/ui/Container";
import type { SiteSettings } from "@/types";
import { isPlaceholder } from "@/lib/utils";
import styles from "./ContactPanel.module.css";

export function ContactPanel({ settings: s }: { settings: SiteSettings }) {
  return (
    <Container>
      <div className={styles.grid}>
        <div className={styles.details}>
          <div className={styles.block}>
            <h2 className={styles.label}>Address</h2>
            <address className={styles.value}>
              {s.legalName}<br />
              {s.address.street}<br />
              {s.address.locality}, {s.address.city} {s.address.postalCode}<br />
              {s.address.region}, India
            </address>
          </div>
          <div className={styles.block}>
            <h2 className={styles.label}>Phone</h2>
            {isPlaceholder(s.phone) ? <p className={styles.todo}>{s.phone}</p> : <a className={styles.value} href={`tel:${s.phone.replace(/\s/g, "")}`}>{s.phone}</a>}
          </div>
          <div className={styles.block}>
            <h2 className={styles.label}>Email</h2>
            {isPlaceholder(s.email) ? <p className={styles.todo}>{s.email}</p> : <a className={styles.value} href={`mailto:${s.email}`}>{s.email}</a>}
          </div>
          <div className={styles.block}>
            <h2 className={styles.label}>Buy online</h2>
            <a className={styles.value} href={s.indiamartUrl} target="_blank" rel="noopener noreferrer">
              Polyene on IndiaMART<span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
        <div className={styles.formWrap}>
          <h2 className={styles.formTitle}>Send us a message</h2>
          <ContactForm />
        </div>
      </div>
      <div className={styles.map}>
        <iframe
          title="Map: Polyene, T.V.K. Industrial Estate, Guindy, Chennai"
          src={s.mapEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          width="1200"
          height="420"
        />
      </div>
    </Container>
  );
}
