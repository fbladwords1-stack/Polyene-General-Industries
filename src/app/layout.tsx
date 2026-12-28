import type { Metadata, Viewport } from "next";
import { Geist, Mona_Sans } from "next/font/google";
import "@/styles/globals.css";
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
  themeColor: "#053f5c",
  width: "device-width",
  initialScale: 1,
};

/** Fonts and base styles only. Public pages add the header and footer in (site)/layout.tsx. */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${geist.variable} ${mona.variable}`}>
      <head>
        {/* Without JavaScript, show every scroll-reveal element immediately. */}
        <noscript>
          <style>{`[data-reveal],[data-reveal] *{opacity:1!important;transform:none!important;animation:none!important}`}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
