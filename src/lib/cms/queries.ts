/** All GROQ queries in one place. Projections return the shapes in src/types. */

const image = `{ "src": asset->url, alt, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height }`;
const seo = `seo{ title, description, "ogImage": ogImage.asset->url, noindex }`;

export const productLinesQuery = `*[_type == "productLine"] | order(order asc){
  "slug": slug.current, name, tagline, description, audience, order, art, showComparison,
  "image": heroImage${image}, ${seo}
}`;

const productFields = `
  "slug": slug.current, "line": productLine->slug.current, name, productCode,
  shortDescription, useCase, "images": images[]${image}, art, capacityLitres,
  "specs": { capacity, material, colour, closureType, weight, dimensions, "extra": extraSpecs[]{ label, value } },
  priceINR, priceUnit, moq, "priceOnRequest": coalesce(priceOnRequest, !defined(priceINR)),
  "pdOption": coalesce(pdOption, false), "foodGrade": coalesce(foodGrade, false),
  "industries": industries[]->slug.current, "datasheet": datasheet.asset->url,
  "relatedProducts": relatedProducts[]->slug.current, "status": coalesce(status, "active"), ${seo}
`;

export const productsQuery = `*[_type == "product" && status != "hidden"] | order(capacityLitres asc){ ${productFields} }`;

export const industriesQuery = `*[_type == "industry"] | order(order asc){
  "slug": slug.current, name, intro, need, icon, toConfirm, "image": image${image}, ${seo}
}`;

export const clientsQuery = `*[_type == "client"] | order(order asc){
  name, sector, quote, order, "logo": logo${image}, "letter": letter.asset->url
}`;

export const milestonesQuery = `*[_type == "milestone"] | order(order asc){ year, title, description, art, "image": image${image} }`;

export const awardsQuery = `*[_type == "award"] | order(order asc){ year, title, description }`;

export const downloadsQuery = `*[_type == "download"] | order(title asc){
  title, type, "file": file.asset->url, "productLine": productLine->slug.current
}`;

export const newsQuery = `*[_type == "newsItem"] | order(date desc){
  "slug": slug.current, title, date, "dateLabel": coalesce(dateLabel, date), summary,
  "body": body, "images": images[]${image}, ${seo}
}`;

export const faqsQuery = `*[_type == "faq"] | order(order asc){ question, answer, category, order }`;

export const siteSettingsQuery = `*[_type == "siteSettings"][0]{
  name, legalName, tagline, foundingYear, address, phone, email, enquiryEmail,
  indiamartUrl, mapEmbedUrl, social, capabilitiesEnabled
}`;
