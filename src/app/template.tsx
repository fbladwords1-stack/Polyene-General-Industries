import { PageTransition } from "@/components/layout/PageTransition";

/** Re-mounts on every navigation, giving a soft fade between routes. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
