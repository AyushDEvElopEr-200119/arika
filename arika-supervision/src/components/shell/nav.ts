import {
  Activity,
  ChartColumn,
  Layers,
  LayoutGrid,
  RefreshCw,
  TrendingUp,
  Truck,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  badge?: number;
  search: string;
};

export const nav: { section?: string; items: NavItem[] }[] = [
  {
    items: [
      { href: "/", label: "Overview", icon: LayoutGrid, search: "Search corporates, bookings, Amendment ID, staff…" },
    ],
  },
  {
    section: "Control",
    items: [
      { href: "/control-tower", label: "Control Tower", icon: Activity, badge: 12, search: "Search queue items, bookings, owners…" },
      { href: "/approvals", label: "Approvals Desk", icon: Layers, badge: 4, search: "Search approvals, refunds, credit requests…" },
    ],
  },
  {
    section: "Departments",
    items: [
      { href: "/sales", label: "Sales & CRM", icon: TrendingUp, search: "Search leads, accounts, quotations…" },
      { href: "/operations", label: "Operations", icon: RefreshCw, search: "Search Booking ID, Amendment ID, PNR…" },
      { href: "/finance", label: "Finance", icon: Wallet, search: "Search invoices, notes, accounts, suppliers…" },
      { href: "/suppliers", label: "Suppliers & APIs", icon: Truck, search: "Search suppliers, endpoints, correlation ID…" },
    ],
  },
  {
    section: "Insights",
    items: [
      { href: "/reports", label: "Reports", icon: ChartColumn, search: "Search reports, corporates, products…" },
    ],
  },
];

export const allNav = nav.flatMap((g) => g.items);

export function activeItem(pathname: string) {
  return (
    allNav.find((i) => (i.href === "/" ? pathname === "/" : pathname.startsWith(i.href))) ?? allNav[0]
  );
}
