import { formatINR } from "@/lib/utils";
import styles from "./PriceBlock.module.css";

interface PriceBlockProps {
  priceINR?: number;
  priceUnit?: string;
  moq?: string;
  priceOnRequest: boolean;
}

export function PriceBlock({ priceINR, priceUnit = "piece", moq, priceOnRequest }: PriceBlockProps) {
  const showPrice = !priceOnRequest && typeof priceINR === "number";
  return (
    <div className={styles.block}>
      <div>
        <p className={styles.label}>Price</p>
        {showPrice ? (
          <p className={styles.price}>
            {formatINR(priceINR)} <span className={styles.unit}>/ {priceUnit}</span>
          </p>
        ) : (
          <p className={styles.price}>Price on request</p>
        )}
        {showPrice && <p className={styles.small}>Ex-works list price. Taxes and freight extra.</p>}
      </div>
      {moq && (
        <div>
          <p className={styles.label}>Minimum order</p>
          <p className={styles.moq}>{moq}</p>
        </div>
      )}
    </div>
  );
}
