import Script from "next/script";
import { SiteChrome } from "@/components/layout/SiteChrome";

/** Saving in the admin refreshes pages at once; this hourly refresh is a safety net after a deploy. */
export const revalidate = 3600;

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteChrome>{children}</SiteChrome>
      {GA_ID && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
          <Script id="ga" strategy="lazyOnload">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
          </Script>
        </>
      )}
    </>
  );
}
