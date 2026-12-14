import {
  BriefcaseBusiness,
  CircleCheck,
  FileText,
  Headphones,
  LayoutGrid,
  Plane,
  ReceiptText,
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
    items: [{ href: "/", label: "Home", icon: LayoutGrid, search: "Search trips, PNR, bookings…" }],
  },
  {
    section: "My Travel",
    items: [
      { href: "/book", label: "Book Travel", icon: Plane, search: "Search flights, hotels, holidays…" },
      { href: "/trips", label: "My Trips", icon: BriefcaseBusiness, search: "Search trips, PNR, booking ID…" },
      { href: "/requests", label: "My Requests", icon: CircleCheck, badge: 2, search: "Search requests, REQ ID…" },
      { href: "/expenses", label: "Expenses", icon: ReceiptText, search: "Search expenses, receipts…" },
      { href: "/visa", label: "Visa & Documents", icon: FileText, search: "Search documents, visa applications…" },
    ],
  },
  {
    section: "Help",
    items: [
      {
        href: "mailto:traveldesk@arikatravels.com",
        label: "Support",
        icon: Headphones,
        search: "Search trips, PNR, bookings…",
        external: true,
      },
    ],
  },
];

export const allNav = nav.flatMap((g) => g.items).filter((i) => !i.external);

export function activeItem(pathname: string) {
  return (
    allNav.find((i) => (i.href === "/" ? pathname === "/" : pathname.startsWith(i.href))) ?? allNav[0]
  );
}
