import { Check } from "lucide-react";
import { QuoteForm } from "@/components/forms/QuoteForm";
import type { ProductPhotos } from "@/components/forms/QuoteForm";
import { Container } from "@/components/ui/Container";
import styles from "./QuotePanel.module.css";

const steps = [
  { title: "Tell us what you need", text: "Product, quantity and delivery city." },
  { title: "We check and price it", text: "Our team confirms specifications, MOQ and freight." },
  { title: "You get a quotation", text: "Usually within 2 hours." },
];

const include = ["Product and size", "Quantity you need", "Delivery city", "Colour or closure, if it matters"];

/** Quote page body: sticky "how it works" panel on the left, the sectioned form on the right. */
export function QuotePanel({ productOptions, productPhotos }: { productOptions: string[]; productPhotos: ProductPhotos }) {
  return (
    <Container>
      <div className={styles.grid}>
        <aside className={styles.aside} aria-label="How quotes work">
          <div className={styles.how}>
            <p className={styles.kicker}><span className={styles.square} aria-hidden="true" />How it works</p>
            <p className={styles.howTitle}>From request to quotation in three steps</p>
            <ol className={styles.steps} role="list">
              {steps.map((s, i) => (
                <li key={s.title} className={styles.step}>
                  <span className={styles.num} aria-hidden="true">{i + 1}</span>
                  <span className={styles.stepBody}>
                    <span className={styles.stepTitle}>{s.title}</span>
                    <span className={styles.stepText}>{s.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className={styles.tips}>
            <p className={styles.tipsTitle}>For a faster quote, include</p>
            <ul className={styles.tipList} role="list">
              {include.map((t) => (
                <li key={t}><Check size={16} strokeWidth={2.5} aria-hidden="true" className={styles.tick} />{t}</li>
              ))}
            </ul>
            <p className={styles.note}>This form requests a quotation only. There is no online payment or checkout.</p>
          </div>
        </aside>
        <div className={styles.formWrap}>
          <QuoteForm productOptions={productOptions} productPhotos={productPhotos} />
        </div>
      </div>
    </Container>
  );
}
