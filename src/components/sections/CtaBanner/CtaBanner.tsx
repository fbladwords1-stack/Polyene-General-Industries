import Image from "next/image";
import { getSiteText } from "@/lib/cms/fetchers";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ContactForm } from "@/components/forms/ContactForm";
import { ScrollScale } from "./ScrollScale";
import styles from "./CtaBanner.module.css";

interface CtaBannerProps {
  title?: string;
  text?: string;
  product?: string;
  /** Show the short enquiry form (Manufact "Get in touch" layout). Otherwise two buttons. */
  withForm?: boolean;
}

/** Pactum "Let's talk" band: tall edge-to-edge photo, a very large centered heading, then buttons or a form. */
export async function CtaBanner({
  title: ownTitle,
  text: ownText,
  product,
  withForm = false,
}: CtaBannerProps) {
  const href = product ? `/request-a-quote/?product=${encodeURIComponent(product)}` : "/request-a-quote/";
  const t = await getSiteText("talk");
  const title = ownTitle ?? t.title;
  const text = ownText ?? t.text;
  const words = title.split(" ");
  const last = words.pop();
  return (
    <section className={styles.section} aria-labelledby="cta-title">
      <Image src={t.image.src} alt="" fill sizes="100vw" className={styles.bgImage} />
      <div className={styles.shade} aria-hidden="true" />
      <Container className={styles.inner}>
        <div className={styles.head}>
          <h2 id="cta-title" className={`${styles.title} ${title.length <= 16 ? styles.titleBig : ""}`}>{words.join(" ")} <span className={styles.accent}>{last}</span></h2>
          <p className={styles.text}>{text}</p>
        </div>
        {withForm ? (
          <div className={styles.form}><ContactForm dark submitLabel="Send your details" /></div>
        ) : (
          <div className={styles.actions}>
            <Button href={href} variant="ghost" arrow size="lg">Request a Quote</Button>
            <Button href="/contact/" variant="ghost" size="lg">Contact us</Button>
          </div>
        )}
      </Container>
      <ScrollScale target="cta-title" />
    </section>
  );
}
