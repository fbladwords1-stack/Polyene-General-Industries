import { Award, Building2, CircleHelp, Download, Factory, FilePenLine, FileText, History, Inbox, Landmark, LayoutDashboard, Newspaper, Package, Phone, Search, UserRound, Users, type LucideIcon } from "lucide-react";

export interface Place { href: string; label: string; icon: LucideIcon; admin?: boolean }

/** The admin menu. Also names the current screen in the top bar. */
export const MENU: { title: string; items: Place[] }[] = [
  { title: "Overview", items: [
    { href: "/admin/", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/enquiries/", label: "Enquiries", icon: Inbox, admin: true },
  ] },
  { title: "Website content", items: [
    { href: "/admin/content/products/", label: "Products", icon: Package },
    { href: "/admin/content/pages/", label: "Pages", icon: FileText },
    { href: "/admin/content/news/", label: "News and events", icon: Newspaper },
    { href: "/admin/content/industries/", label: "Industries", icon: Factory },
    { href: "/admin/content/clients/", label: "Clients", icon: Building2 },
    { href: "/admin/content/milestones/", label: "Legacy timeline", icon: Landmark },
    { href: "/admin/content/awards/", label: "Awards", icon: Award },
    { href: "/admin/content/faqs/", label: "FAQs", icon: CircleHelp },
    { href: "/admin/content/downloads/", label: "Downloads", icon: Download },
    { href: "/admin/drafts/", label: "Drafts", icon: FilePenLine },
    { href: "/admin/content/settings/", label: "Contact details", icon: Phone },
  ] },
  { title: "Manage", items: [
    { href: "/admin/history/", label: "History", icon: History },
    { href: "/admin/users/", label: "Team accounts", icon: Users, admin: true },
    { href: "/admin/account/", label: "My password", icon: UserRound },
  ] },
];

/** Screens reached through another menu item. */
const PARENT: Record<string, string> = { lines: "products", site: "pages", legal: "pages" };

export function placeOf(path: string): { group: string; place: Place } {
  if (path.startsWith("/admin/search/")) return { group: "Overview", place: { href: path, label: "Search", icon: Search } };
  const at = path.replace(/^\/admin\/content\/(\w+)\//, (_, k: string) => `/admin/content/${PARENT[k] ?? k}/`);
  for (const g of MENU) for (const place of g.items) if (place.href === "/admin/" ? at === place.href : at.startsWith(place.href)) return { group: g.title, place };
  return { group: MENU[0].title, place: MENU[0].items[0] };
}
