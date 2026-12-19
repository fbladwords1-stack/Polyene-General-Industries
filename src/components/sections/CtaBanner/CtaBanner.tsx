import Image from "next/image";
import { photos } from "@/content/images";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ContactForm } from "@/components/forms/ContactForm";
import styles from "./CtaBanner.module.css";

interface CtaBannerProps {
  title?: string;
  text?: string;
  product?: string;
  /** Show the short enquiry form (Manufact "Get in touch" layout). Otherwise two buttons. */
  withForm?: boolean;
}

/** Full-width dark photo band: centered tag and heading, then a form or the quote buttons. */
export function CtaBanner({
  title = "Ready to talk specifications?",
  text = "Tell us the product, quantity and where it ships. Our team replies with a quotation within one working day.",
  product,
  withForm = false,
}: CtaBannerProps) {
  const href = product ? `/request-a-quote/?product=${encodeURIComponent(product)}` : "/request-a-quote/";
  const words = title.split(" ");
  const last = words.pop();
  return (
    <section className={styles.section} aria-labelledby="cta-title">
      <Image src={photos.warehouseLit.src} alt="" fill sizes="100vw" className={styles.bgImage} />
      <div className={styles.shade} aria-hidden="true" />
      <Container className={styles.inner}>
        <div className={styles.head}>
          <p className={styles.chip}><span className={styles.square} aria-hidden="true" />Get in touch</p>
          <h2 id="cta-title" className={styles.title}>{words.join(" ")} <span className={styles.accent}>{last}</span></h2>
          <p className={styles.text}>{text}</p>
        </div>
        {withForm ? (
          <div className={styles.form}><ContactForm dark submitLabel="Send your details" /></div>
        ) : (
          <div className={styles.actions}>
            <Button href={href} variant="cta" arrow size="lg">Request a Quote</Button>
            <Button href="/contact/" variant="light" size="lg">Contact us</Button>
          </div>
        )}
      </Container>
    </section>
  );
}
