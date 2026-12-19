import { QuoteForm } from "@/components/forms/QuoteForm";
import { Container } from "@/components/ui/Container";
import styles from "./QuotePanel.module.css";

const steps = [
  { title: "Tell us what you need", text: "Product, quantity and delivery city." },
  { title: "We check and price it", text: "Our team confirms specifications, MOQ and freight." },
  { title: "You get a quotation", text: "Usually within one working day." },
];

export function QuotePanel({ productOptions }: { productOptions: string[] }) {
  return (
    <Container>
      <div className={styles.grid}>
        <aside className={styles.aside} aria-label="How quotes work">
          <ol className={styles.steps} role="list">
            {steps.map((s, i) => (
              <li key={s.title} className={styles.step}>
                <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className={styles.stepTitle}>{s.title}</span>
                  <span className={styles.stepText}>{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className={styles.note}>
            This form requests a quotation only. There is no online payment or checkout.
          </p>
        </aside>
        <div className={styles.formWrap}>
          <QuoteForm productOptions={productOptions} />
        </div>
      </div>
    </Container>
  );
}
