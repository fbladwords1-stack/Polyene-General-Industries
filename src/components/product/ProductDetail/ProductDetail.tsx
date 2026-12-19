import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PdOptionNote } from "@/components/product/PdOptionNote";
import { PriceBlock } from "@/components/product/PriceBlock";
import { ProductGallery } from "@/components/product/ProductGallery";
import { SpecTable } from "@/components/product/SpecTable";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import type { Industry, Product, ProductLine } from "@/types";
import styles from "./ProductDetail.module.css";

interface ProductDetailProps {
  product: Product;
  line: ProductLine;
  industries: Industry[];
  crumbs: Crumb[];
}

/** Product page body: use case first, then specifications. No decorative motion here. */
export function ProductDetail({ product: p, line, industries, crumbs }: ProductDetailProps) {
  const quoteHref = `/request-a-quote/?product=${encodeURIComponent(p.name)}`;
  return (
    <section className={styles.sheet}>
    <Container>
      <div className={styles.crumbs}><Breadcrumbs items={crumbs} /></div>
      <div className={styles.grid}>
        <div className={styles.gallery}>
          <ProductGallery images={p.images} art={p.art} name={p.name} />
        </div>
        <div className={styles.info}>
          <p className={styles.line}><Link href={`/products/${line.slug}/`}>{line.name}</Link></p>
          <h1 className={styles.title}>{p.name}</h1>
          {(p.productCode || p.foodGrade || p.pdOption) && (
            <div className={styles.badges}>
              {p.productCode && <Badge>Code {p.productCode}</Badge>}
              {p.pdOption && <Badge tone="primary">PD option</Badge>}
              {p.foodGrade && <Badge tone="success">Food grade</Badge>}
            </div>
          )}

          <div className={styles.useCase}>
            <p className={styles.lead}>{p.shortDescription}</p>
            <p>{p.useCase}</p>
          </div>

          <PriceBlock priceINR={p.priceINR} priceUnit={p.priceUnit} moq={p.moq} priceOnRequest={p.priceOnRequest} />

          {p.pdOption && <PdOptionNote />}

          <div className={styles.actions}>
            <Button href={quoteHref} variant="cta" arrow size="lg">Request a Quote</Button>
            {p.datasheet ? (
              <Button href={p.datasheet} variant="secondary" size="lg" external>Datasheet (PDF)</Button>
            ) : (
              <span className={styles.muted}>Datasheet coming soon</span>
            )}
          </div>

          {industries.length > 0 && (
            <div className={styles.industries}>
              <h2 className={styles.subhead}>Industries served</h2>
              <ul role="list" className={styles.chips}>
                {industries.map((i) => (
                  <li key={i.slug}><Link href={`/industries/${i.slug}/`}>{i.name}</Link></li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <section className={styles.specs} aria-labelledby="specs-title">
        <h2 id="specs-title" className={styles.sectionTitle}>Specifications</h2>
        <SpecTable specs={p.specs} productCode={p.productCode} />
      </section>
    </Container>
    </section>
  );
}
