import { Mail, MapPin, Phone, ShoppingBag } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { SiteSettings } from "@/types";
import { isPlaceholder } from "@/lib/utils";
import styles from "./ContactPanel.module.css";

/**
 * Contact: label row; left, the ways to reach us as clear tiles plus a dark
 * "need prices?" panel; right, the message form in its own card; below, the map
 * with an address card and a directions button.
 */
export function ContactPanel({ settings: s }: { settings: SiteSettings }) {
  const fullAddress = `${s.address.street}, ${s.address.locality}, ${s.address.city} ${s.address.postalCode}, ${s.address.region}, India`;
  const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${s.legalName}, ${fullAddress}`)}`;
  const phoneOk = !isPlaceholder(s.phone);
  const emailOk = !isPlaceholder(s.email);

  return (
    <Container>
      <div className={styles.wrap}>
        <div className={styles.head}>
          <h2 className={styles.label}>Get in touch</h2>
          <p className={styles.note}>Guindy, Chennai<span className={styles.dot} aria-hidden="true" /></p>
        </div>

        <div className={styles.grid}>
          <div className={styles.side}>
            <p className={styles.lead}>Call, write or visit the plant. Tell us the product, quantity and where it needs to go, and our team will come back to you.</p>

            <ul className={styles.ways} role="list">
              <li className={styles.way}>
                <span className={styles.icon} aria-hidden="true"><Phone size={18} /></span>
                <div className={styles.wayText}>
                  <h3 className={styles.wayLabel}>Phone</h3>
                  {phoneOk ? <a className={styles.wayValue} href={`tel:${s.phone.replace(/\s/g, "")}`}>{s.phone}</a> : <p className={styles.todo}>{s.phone}</p>}
                </div>
              </li>
              <li className={styles.way}>
                <span className={styles.icon} aria-hidden="true"><Mail size={18} /></span>
                <div className={styles.wayText}>
                  <h3 className={styles.wayLabel}>Email</h3>
                  {emailOk ? <a className={styles.wayValue} href={`mailto:${s.email}`}>{s.email}</a> : <p className={styles.todo}>{s.email}</p>}
                </div>
              </li>
              <li className={styles.way}>
                <span className={styles.icon} aria-hidden="true"><MapPin size={18} /></span>
                <div className={styles.wayText}>
                  <h3 className={styles.wayLabel}>Plant and office</h3>
                  <address className={styles.address}>
                    {s.legalName}<br />
                    {s.address.street}, {s.address.locality}<br />
                    {s.address.city} {s.address.postalCode}, {s.address.region}
                  </address>
                </div>
              </li>
              <li className={styles.way}>
                <span className={styles.icon} aria-hidden="true"><ShoppingBag size={18} /></span>
                <div className={styles.wayText}>
                  <h3 className={styles.wayLabel}>Buy online</h3>
                  <a className={styles.wayValue} href={s.indiamartUrl} target="_blank" rel="noopener noreferrer">
                    Polyene on IndiaMART<span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                </div>
              </li>
            </ul>

            <div className={styles.quote}>
              <div>
                <h3 className={styles.quoteTitle}>Need prices?</h3>
                <p className={styles.quoteText}>Send the product and quantity, and we will reply with a quotation.</p>
              </div>
              <Button href="/request-a-quote/" variant="light" arrow>Request a quote</Button>
            </div>
          </div>

          <div className={styles.formCard}>
            <div className={styles.formHead}>
              <h2 className={styles.formTitle}>Send us a message</h2>
              <p className={styles.formSub}>Fields marked * are required.</p>
            </div>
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
            height="460"
          />
          <div className={styles.mapCard}>
            <p className={styles.mapLabel}>Find us</p>
            <p className={styles.mapAddress}>{fullAddress}</p>
            <Button href={directions} external variant="primary" arrow>Get directions</Button>
          </div>
        </div>
      </div>
    </Container>
  );
}
