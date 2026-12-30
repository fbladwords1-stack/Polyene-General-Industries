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
  ["/profile.html", "/about/company-profile/"],
  ["/our-milestones.html", "/about/our-legacy/"],
  ["/our-founders.html", "/about/founders-people/"],
  ["/registration-directors-info.html", "/about/registration-directors/"],
  ["/corporate-video.html", "/about/corporate-video/"],
  ["/infrastructure.html", "/about/infrastructure/"],
  ["/quality.html", "/about/quality-certifications/"],
  ["/testimonial.html", "/about/clients-testimonials/"],
  ["/awards-and-memberships.html", "/about/awards-memberships/"],
  ["/corporate-brochure.html", "/resources/brochure-catalogue/"],
  ["/news.html", "/resources/news-events/"],
  ["/photos.html", "/products/"],
  ["/enquiry.html", "/contact/"],
  ["/sitemap.html", "/sitemap/"],
];


const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    // Resized photos are kept for 7 days, so they are not made again for each visitor.
    minimumCacheTTL: 604800,
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io" },
      // Temporary placeholder photos (src/content/images.ts)
      { protocol: "https", hostname: "images.unsplash.com" },
      // Corporate video poster frame
      { protocol: "https", hostname: "i.ytimg.com" },
    ],
  },
  experimental: {
    // How long the browser may show a page it already has, in seconds. Saving something in the admin clears it.
    staleTimes: { dynamic: 20, static: 60 },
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
