"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, FileText } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ProductGallery } from "@/components/product/ProductGallery";
import { VariantPicker } from "@/components/product/VariantPicker";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { formatINR } from "@/lib/utils";
import type { Industry, Product, ProductLine, SpecRow } from "@/types";
import styles from "./ProductDetail.module.css";

interface ProductDetailProps {
  product: Product;
  line: ProductLine;
  siblings: Product[];
  industries: Industry[];
  crumbs: Crumb[];
}

/**
 * Product page. Left: photo, then specifications under it. Right (stays in view on desktop):
 * name, one line, size picker, ordering details (price, quote button, datasheet).
 * On phones the specifications come last.
 * Price sits right under the picker so a size change shows its price on the same screen.
 * Picking another size swaps the whole sheet on this page (no navigation, no URL change).
 * `industries` covers every item in the line; `crumbs` stops at the line (the product crumb is added here).
 */
export function ProductDetail({ product: initial, line, siblings, industries: lineIndustries, crumbs: baseCrumbs }: ProductDetailProps) {
  const [slug, setSlug] = useState(initial.slug);
  const infoRef = useRef<HTMLDivElement>(null);

  // The pinned column can be taller than the screen (long size lists). Its height lets the CSS
  // pin it by its bottom edge then, so the price and quote button are never cut off.
  useEffect(() => {
    const el = infoRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => el.style.setProperty("--info-h", `${el.offsetHeight}px`));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const p = siblings.find((s) => s.slug === slug) ?? initial;
  const industries = lineIndustries.filter((i) => p.industries.includes(i.slug));
  const crumbs = [...baseCrumbs, { name: p.name, href: `/products/${line.slug}/${p.slug}/` }];
  const quoteHref = `/request-a-quote/?product=${encodeURIComponent(p.name)}`;
  const unit = p.priceUnit ?? "piece";
  const showPrice = !p.priceOnRequest && typeof p.priceINR === "number";

  const s = p.specs;
  const rows: SpecRow[] = [
    ...(p.productCode ? [{ label: "Product code", value: p.productCode }] : []),
    ...(s.capacity ? [{ label: "Capacity", value: s.capacity }] : []),
    ...(s.material ? [{ label: "Material", value: s.material }] : []),
    ...(s.colour ? [{ label: "Colour", value: s.colour }] : []),
    ...(s.closureType ? [{ label: "Closure", value: s.closureType }] : []),
    ...(s.weight ? [{ label: "Weight", value: s.weight }] : []),
    ...(s.dimensions ? [{ label: "Dimensions", value: s.dimensions }] : []),
    ...(s.extra ?? []),
    ...(p.foodGrade ? [{ label: "Food grade", value: "Yes" }] : []),
    ...(p.pdOption ? [{ label: "Poly Dispenser", value: "Takes the PD pouring cap" }] : []),
  ];
  const industryNames = industries.map((i) => i.name).join(", ");

  return (
    <section className={styles.sheet}>
      <Container>
        <div className={styles.crumbs}><Breadcrumbs items={crumbs} /></div>
        <div className={styles.grid}>
          <div className={styles.gallery}>
            <ProductGallery key={p.slug} images={p.images} art={p.art} name={p.name} />
          </div>

          <div className={styles.info} ref={infoRef}>
            <header className={styles.head}>
              <h1 className={styles.title}>{p.name}</h1>
              <p className={styles.lead}>{p.shortDescription}</p>
              {siblings.length > 1 && <VariantPicker current={p} items={siblings} lineName={line.name} onPick={setSlug} />}
            </header>

            <section className={styles.block} aria-labelledby="order-title">
              <h2 id="order-title" className={styles.h2}>Ordering details</h2>
              {showPrice ? (
                <dl className={styles.order}>
                  <div>
                    <dt>Price</dt>
                    <dd key={p.slug} className={`${styles.price} ${styles.swap}`}>{formatINR(p.priceINR!)}<span> / {unit}</span></dd>
                  </div>
                  <div>
                    <dt>Minimum order</dt>
                    <dd key={`${p.slug}-moq`} className={`${styles.moq} ${styles.swap}`}>{p.moq ?? "On request"}</dd>
                  </div>
                </dl>
              ) : (
                <p key={p.slug} className={`${styles.text} ${styles.swap}`}>
                  {p.moq ? `Pricing is available on request. Minimum order: ${p.moq}.` : "Pricing and minimum order quantity are available on request."}
                </p>
              )}
              {showPrice && <p className={styles.small}>Ex-works Chennai. GST and freight extra.</p>}

              <div className={styles.cta}>
                <Button href={quoteHref} variant="secondary" arrow size="lg" className={styles.quote}>Request a Quote</Button>
                <p className={styles.text}>Send your quantity for a quote within one working day.</p>
              </div>

              {p.datasheet ? (
                <a href={p.datasheet} className={styles.datasheet} target="_blank" rel="noopener noreferrer">
                  <FileText size={20} strokeWidth={1.6} aria-hidden="true" />Datasheet (PDF)
                </a>
              ) : (
                <p className={styles.datasheet}><FileText size={20} strokeWidth={1.6} aria-hidden="true" />Datasheet coming soon</p>
              )}
            </section>
          </div>

          <details className={styles.specs} open>
            <summary className={styles.summary}>
              <h2 className={styles.h2}>Specifications</h2>
              <span className={styles.chev}><ChevronDown size={18} strokeWidth={2} aria-hidden="true" /></span>
            </summary>
            <dl className={styles.rows}>
              {rows.map((r) => (
                <div key={r.label} className={styles.row}>
                  <dt>{r.label}</dt>
                  <dd>{r.value}</dd>
                </div>
              ))}
              {industries.length > 0 && (
                <div className={styles.row}>
                  <dt>{industries.length > 1 ? "Industries served" : "Industry served"}</dt>
                  <dd>{industryNames}</dd>
                </div>
              )}
            </dl>
          </details>
        </div>
      </Container>
    </section>
  );
}
