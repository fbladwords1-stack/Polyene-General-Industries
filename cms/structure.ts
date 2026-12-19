import type { StructureResolver } from "sanity/structure";

/** Studio sidebar. "Prices" lists every product sorted by line, for quick weekly price edits. */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Prices (quick edit)")
        .child(
          S.documentTypeList("product")
            .title("Prices")
            .defaultOrdering([{ field: "productLine", direction: "asc" }, { field: "capacityLitres", direction: "asc" }]),
        ),
      S.divider(),
      S.documentTypeListItem("productLine").title("Product lines"),
      S.documentTypeListItem("product").title("Products"),
      S.documentTypeListItem("industry").title("Industries"),
      S.divider(),
      S.documentTypeListItem("client").title("Clients"),
      S.documentTypeListItem("milestone").title("Legacy milestones"),
      S.documentTypeListItem("award").title("Awards"),
      S.documentTypeListItem("newsItem").title("News & events"),
      S.documentTypeListItem("download").title("Downloads"),
      S.documentTypeListItem("faq").title("FAQs"),
      S.divider(),
      S.listItem().title("Site settings").child(S.document().schemaType("siteSettings").documentId("siteSettings")),
    ]);
