import type { NextConfig } from "next";

/** 301 redirects from the old IndiaMART site (brief section 8). */
const legacyRedirects: Array<[string, string]> = [
  ["/blow-molded-plastic-products.html", "/products/"],
  ["/sharps-container-and-medical-hospital-supplies.html", "/products/polysharps/"],
  ["/plastic-container.html", "/products/polysharps/"],
  ["/plastic-drum-narrow-mouth-barrel-waterchemical.html", "/products/barrels/"],
  ["/narrow-mouth-barrel.html", "/products/barrels/"],
  ["/hdpe-drums.html", "/products/barrels/"],
  ["/plastic-drums.html", "/products/barrels/"],
  ["/debris-polychute-system.html", "/products/polychute-system/"],
  ["/jerrycan-hdpe-plastic-can-stackable-jerry-can.html", "/products/jerry-cans/"],
  ["/plastic-jerry-cans.html", "/products/jerry-cans/"],
  ["/plastic-can-hdpe-5-ltr-jerry-can-square-model.html", "/products/jerry-cans/"],
  ["/plastic-jerry-can.html", "/products/jerry-cans/"],
  ["/hdpe-floating-docks.html", "/products/polyfloat/"],
  ["/profile.html", "/about/"],
  ["/our-milestones.html", "/about/#our-legacy"],
  ["/our-founders.html", "/about/#founders-people"],
  ["/registration-directors-info.html", "/about/"],
  ["/corporate-video.html", "/about/"],
  ["/infrastructure.html", "/about/#infrastructure"],
  ["/quality.html", "/about/#quality-certifications"],
  ["/testimonial.html", "/about/#clients-testimonials"],
  ["/awards-and-memberships.html", "/about/#awards-memberships"],
  ["/corporate-brochure.html", "/resources/brochure-catalogue/"],
  ["/news.html", "/resources/news-events/"],
  ["/photos.html", "/products/"],
  ["/enquiry.html", "/contact/"],
  ["/sitemap.html", "/sitemap/"],
];

/** The About subpages are now sections of /about/ (one page). Old URLs jump to their section. */
const aboutSections = ["our-legacy", "founders-people", "endowment-lecture", "infrastructure", "quality-certifications", "clients-testimonials", "awards-memberships", "sustainability-epr"];
legacyRedirects.push(...aboutSections.map((s): [string, string] => [`/about/${s}/`, `/about/#${s}`]));

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io" },
      // Temporary placeholder photos (src/content/images.ts)
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  async redirects() {
    return legacyRedirects.map(([source, destination]) => ({
      source,
      destination,
      statusCode: 301 as const,
    }));
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
