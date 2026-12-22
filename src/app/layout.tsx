import type { Metadata, Viewport } from "next";
import { Geist, Mona_Sans } from "next/font/google";
import Script from "next/script";
import "@/styles/globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SkipLink } from "@/components/layout/SkipLink";
import { JsonLd } from "@/components/seo/JsonLd";
import { getSiteSettings } from "@/lib/cms/fetchers";
import { organizationSchema } from "@/lib/seo/schema";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { HashScroll } from "@/components/ui/HashScroll";
import { MotionEngine } from "@/components/ui/MotionEngine";
import { SITE_URL } from "@/lib/constants";

const geist = Geist({ subsets: ["latin"], display: "swap", variable: "--font-geist", weight: ["400", "500", "600"] });
const mona = Mona_Sans({ subsets: ["latin"], display: "swap", variable: "--font-mona", weight: ["500", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Polyene | HDPE Blow Moulding in Chennai Since 1958", template: "%s | Polyene" },
  description:
    "Polyene General Industries, Chennai: HDPE jerry cans, barrels, Polysharps sharps collectors, the Polychute debris system and Polyfloat jetties. Blow moulding since 1958.",
  applicationName: "Polyene",
  formatDetection: { telephone: false },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION }
    : undefined,
  icons: { icon: "/icons/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#151515",
  width: "device-width",
  initialScale: 1,
};

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();
  return (
    <html lang="en-IN" className={`${geist.variable} ${mona.variable}`}>
      <head>
        {/* Without JavaScript, show every scroll-reveal element immediately. */}
        <noscript>
          <style>{`[data-reveal],[data-reveal] *{opacity:1!important;transform:none!important;animation:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <SkipLink />
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <SmoothScroll />
        <HashScroll />
        <MotionEngine />
        <JsonLd data={organizationSchema(settings)} />
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
            <Script id="ga" strategy="lazyOnload">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
