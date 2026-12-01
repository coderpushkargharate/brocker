// Header menu items. Shared by the site header and the admin "Header Menu" page.
import type { DB } from "./types";

export type NavItem = { href: string; label: string; short?: string; children?: { href: string; label: string; desc: string }[] };

export const NAV: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/buy-land", label: "Buy Land" },
  { href: "/sell-land", label: "Sell Land" },
  {
    href: "/find-services",
    label: "Find Services",
    short: "Services",
    children: [
      { href: "/find-services", label: "All Services Near You", desc: "Suppliers, contractors, labour & more" },
      { href: "/business-services", label: "Business Services", desc: "Building materials, JCB, borewell, garden…" },
      { href: "/list-business", label: "List Your Business", desc: "Get enquiries from local customers" },
      { href: "/post-requirement?type=service", label: "Post Requirement", desc: "Get quotes from verified providers" },
      { href: "/services", label: "Land Services", desc: "Survey, NA conversion, title search" },
    ],
  },
  { href: "/labour", label: "Labour & Workforce", short: "Labour" },
  { href: "/stamp-duty-calculator", label: "Stamp Duty Calculator", short: "Stamp Duty" },
  { href: "/government-portals", label: "Government Portals", short: "Govt Links" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

/** Hidden until an admin turns them on (used when nothing has been saved yet). */
export const DEFAULT_HIDDEN_NAV = ["/sell-land", "/find-services", "/labour", "/about", "/contact"];

export function hiddenNav(db: DB): string[] {
  return db.serviceSettings?.[0]?.hiddenNav ?? DEFAULT_HIDDEN_NAV;
}
