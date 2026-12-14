import {
  BarChart3,
  Layers,
  LayoutGrid,
  ReceiptText,
  SlidersHorizontal,
  Target,
  TicketsPlane,
  Users,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  badge?: number;
  search: string;
  external?: boolean;
};

export const nav: { section?: string; items: NavItem[] }[] = [
  {
    items: [{ href: "/", label: "Dashboard", icon: LayoutGrid, search: "Search travellers, bookings, invoices…" }],
  },
  {
    section: "Travel Program",
    items: [
      { href: "/approvals", label: "Approvals", icon: Layers, badge: 4, search: "Search requests, travellers, REQ ID…" },
      { href: "/policy", label: "Travel Policy", icon: SlidersHorizontal, search: "Search rules, grades, cost centres…" },
      { href: "/travellers", label: "Travellers", icon: Users, search: "Search name, employee ID, email…" },
      { href: "/bookings", label: "Bookings", icon: TicketsPlane, search: "Search bookings, PNR, travellers, Amendment ID…" },
    ],
  },
  {
    section: "Spend & Billing",
    items: [
      { href: "/cost-centres", label: "Cost Centres", icon: Target, search: "Search cost centres, owners…" },
      { href: "/invoices", label: "Invoices & Credit", icon: ReceiptText, search: "Search invoice, booking ID, GSTIN…" },
      { href: "/reports", label: "Reports", icon: BarChart3, search: "Search reports…" },
    ],
  },
];

export const allNav = nav.flatMap((g) => g.items).filter((i) => !i.external);

const extra: Record<string, NavItem> = {
  "/profile": { href: "/profile", label: "My profile", icon: LayoutGrid, search: "Search travellers, bookings, invoices…" },
  "/settings": { href: "/settings", label: "Account settings", icon: LayoutGrid, search: "Search settings…" },
  "/help": { href: "/help", label: "Help & support", icon: LayoutGrid, search: "Search help articles…" },
};

/** Nav item for the current route; account pages get their own entry so no sidebar link lights up. */
export function activeItem(pathname: string) {
  const own = Object.keys(extra).find((k) => pathname.startsWith(k));
  if (own) return extra[own];
  return allNav.find((i) => (i.href === "/" ? pathname === "/" : pathname.startsWith(i.href))) ?? allNav[0];
}
