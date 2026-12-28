import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SkipLink } from "@/components/layout/SkipLink";
import { JsonLd } from "@/components/seo/JsonLd";
import { HashScroll } from "@/components/ui/HashScroll";
import { MotionEngine } from "@/components/ui/MotionEngine";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { getSiteSettings } from "@/lib/cms/fetchers";
import { organizationSchema } from "@/lib/seo/schema";

/** Header, footer and motion shared by every public page. The admin does not use it. */
export async function SiteChrome({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();
  return (
    <>
      <SkipLink />
      <Header />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer />
      <SmoothScroll />
      <HashScroll />
      <MotionEngine />
      <JsonLd data={organizationSchema(settings)} />
    </>
  );
}
