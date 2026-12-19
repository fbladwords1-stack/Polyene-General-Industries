import { SITE_URL } from "@/lib/constants";
import type { Faq, Product, SiteSettings } from "@/types";

/** JSON-LD builders. Rendered with <JsonLd data={...} />. */

export function organizationSchema(s: SiteSettings) {
  const address = {
    "@type": "PostalAddress",
    streetAddress: `${s.address.street}, ${s.address.locality}`,
    addressLocality: s.address.city,
    addressRegion: s.address.region,
    postalCode: s.address.postalCode,
    addressCountry: s.address.country,
  };
  const contact = s.phone.startsWith("[") ? {} : { telephone: s.phone };
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: s.legalName,
      alternateName: s.name,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/images/polyene-logo.png`,
      foundingDate: String(s.foundingYear),
      address,
      ...contact,
      sameAs: [s.indiamartUrl, ...s.social.map((x) => x.href)],
    },
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#localbusiness`,
      name: s.legalName,
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/opengraph-image`,
      foundingDate: String(s.foundingYear),
      address,
      ...contact,
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
    },
  ];
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.href}`,
    })),
  };
}

export function productSchema(p: Product, lineName: string, path: string) {
  const offers =
    !p.priceOnRequest && p.priceINR
      ? {
          offers: {
            "@type": "Offer",
            price: p.priceINR,
            priceCurrency: "INR",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}${path}`,
            seller: { "@id": `${SITE_URL}/#organization` },
            ...(p.moq ? { eligibleQuantity: { "@type": "QuantitativeValue", description: `MOQ ${p.moq}` } } : {}),
          },
        }
      : {};
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: `${p.shortDescription} ${p.useCase}`,
    category: lineName,
    brand: { "@type": "Brand", name: "Polyene" },
    manufacturer: { "@id": `${SITE_URL}/#organization` },
    ...(p.productCode ? { sku: p.productCode, mpn: p.productCode } : {}),
    ...(p.images[0] ? { image: p.images.map((i) => i.src) } : { image: `${SITE_URL}/opengraph-image` }),
    ...(p.specs.material ? { material: p.specs.material } : {}),
    ...offers,
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs
      .filter((f) => !f.answer.startsWith("[CLIENT"))
      .map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer.replace(/\s*\[CLIENT[^\]]*\]/g, "") },
      })),
  };
}
