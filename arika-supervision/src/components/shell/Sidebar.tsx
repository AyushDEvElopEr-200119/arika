"use client";

import Link from "next/link";
import {
  Activity,
  ChartColumn,
  Headphones,
  LayoutGrid,
  RefreshCw,
  Sparkles,
  TrendingUp,
  Truck,
  Wallet,
  X,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { allNav, type NavItem } from "./nav";

/* each rail icon is a department; its panel lists that department's pages */
type Dept = { key: string; label: string; title: string; icon: LucideIcon; pages: string[]; soon: string[] };

const depts: Dept[] = [
  { key: "overview", label: "Overview", title: "Overview", icon: LayoutGrid, pages: ["/"], soon: ["Alerts centre"] },
  { key: "control", label: "Control", title: "Control", icon: Activity, pages: ["/control-tower", "/approvals"], soon: ["Admin & Audit"] },
  { key: "sales", label: "Sales", title: "Sales & CRM", icon: TrendingUp, pages: ["/sales"], soon: ["Quotations"] },
  { key: "ops", label: "Ops", title: "Operations", icon: RefreshCw, pages: ["/operations"], soon: ["Amendments desk"] },
  { key: "finance", label: "Finance", title: "Finance", icon: Wallet, pages: ["/finance"], soon: ["Reconciliation"] },
  { key: "suppliers", label: "Suppliers", title: "Suppliers & APIs", icon: Truck, pages: ["/suppliers"], soon: ["API health"] },
  { key: "reports", label: "Reports", title: "Reports", icon: ChartColumn, pages: ["/reports"], soon: ["Scheduled exports"] },
];

const byHref = Object.fromEntries(allNav.map((i) => [i.href, i]));
const railBadge = (d: Dept) => d.pages.reduce((n, h) => n + (h === "/control-tower" ? (byHref[h]?.badge ?? 0) : 0), 0);

const askArika = () => window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", ctrlKey: true }));

function ArikaMark() {
  return (
    <svg viewBox="0 0 48 48" className="size-10" aria-label="Arika Travels">
      <path d="M27 2 L46 44 L31 35 L25 19 Z" fill="#e3262e" />
      <path d="M27 2 L2 40 L17 35 L25 19 Z" fill="#a8131b" />
      <path d="M6 33 L43 24 L39 31 L10 37 Z" fill="#ff4d55" opacity="0.9" />
    </svg>
  );
}

export function Sidebar({
  active,
  open,
  onClose,
}: {
  active: NavItem;
  open: boolean;
  onClose: () => void;
}) {
  const dept = depts.find((d) => d.pages.includes(active.href)) ?? depts[0];

  return (
    <>
      {/* mobile backdrop */}
      <div
        onClick={onClose}
        className={cn(
          "fixed inset-0 z-40 bg-night/50 backdrop-blur-sm transition-opacity lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />
      <aside
        data-lenis-prevent
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[280px] transition-transform duration-300 lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        {/* icon rail */}
        <div className="no-scrollbar flex w-[76px] shrink-0 flex-col items-center overflow-y-auto bg-gradient-to-b from-side to-side-2 pb-4 pt-5 text-white">
          <Link href="/" aria-label="Overview" onClick={onClose}>
            <ArikaMark />
          </Link>
          <nav className="mt-7 flex flex-1 flex-col items-center gap-3">
            {depts.map((d) => {
              const on = d === dept;
              const badge = railBadge(d);
              return (
                <Link
                  key={d.key}
                  href={d.pages[0]}
                  onClick={onClose}
                  className="group flex flex-col items-center gap-1"
                  aria-current={on ? "page" : undefined}
                >
                  <span
                    className={cn(
                      "relative grid size-11 place-items-center rounded-xl transition-all",
                      on ? "bg-white text-brand shadow-[0_8px_20px_-8px_rgba(0,0,0,0.6)]" : "text-white/85 group-hover:bg-white/10",
                    )}
                  >
                    <d.icon className="size-5" strokeWidth={2} />
                    {badge > 0 && (
                      <span className="absolute -right-1.5 -top-1.5 grid min-w-[18px] place-items-center rounded-full bg-alert px-1 text-[9.5px] leading-[18px] font-semibold text-white ring-2 ring-side">
                        {badge}
                      </span>
                    )}
                  </span>
                  <span className={cn("text-[10.5px]", on ? "font-semibold text-white" : "text-white/75")}>{d.label}</span>
                </Link>
              );
            })}
          </nav>
          <a
            href="mailto:support@arikatravels.com"
            aria-label="Contact support"
            className="mt-4 grid size-10 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
          >
            <Headphones className="size-[18px]" />
          </a>
          <button
            aria-label="Account menu"
            onClick={() => document.querySelector<HTMLButtonElement>('header [aria-haspopup="menu"]')?.click()}
            className="mt-3 grid size-10 place-items-center rounded-full bg-[#eef2ff] text-[12px] font-semibold text-brand"
          >
            AS
          </button>
        </div>

        {/* department panel */}
        <div className="no-scrollbar relative flex flex-1 flex-col overflow-y-auto rounded-r-[22px] border-r border-line bg-surface px-3.5 pt-6">
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="absolute right-3 top-3 rounded-lg p-1.5 text-muted hover:bg-subtle lg:hidden"
          >
            <X className="size-5" />
          </button>
          <div className="px-1.5 text-[11px] font-semibold tracking-[0.12em] text-brand uppercase">Departments</div>
          <div className="mt-0.5 px-1.5 text-[21px] font-semibold tracking-[-0.01em] text-heading">{dept.title}</div>

          <button
            onClick={askArika}
            className="mt-5 flex h-10 items-center gap-2.5 rounded-xl bg-subtle px-3 text-[14px] font-medium text-ink transition-colors hover:bg-brand/[0.07]"
          >
            <Sparkles className="size-4 text-brand" /> Ask Arika
          </button>

          <div className="mt-6 px-2 text-[11px] font-semibold tracking-[0.12em] text-heading uppercase">Pages</div>
          <ul className="mt-2 space-y-1">
            {dept.pages.map((h) => {
              const item = byHref[h];
              const on = h === active.href;
              const count = h === "/control-tower" ? item.badge : h === "/approvals" ? 4 : undefined;
              return (
                <li key={h}>
                  <Link
                    href={h}
                    onClick={onClose}
                    className={cn(
                      "flex h-10 items-center rounded-lg px-2.5 text-[14px] transition-colors",
                      on ? "bg-brand/[0.08] font-semibold text-heading" : "text-ink/85 hover:bg-subtle",
                    )}
                  >
                    <span className="flex-1">{item.label}</span>
                    {count != null && <span className="text-[12.5px] text-muted tabular">{count}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 px-2 text-[11px] font-semibold tracking-[0.12em] text-heading uppercase">New · To build</div>
          <ul className="mt-2">
            {dept.soon.map((s) => (
              <li key={s} className="flex h-10 items-center px-2.5 text-[14px] text-muted">
                <span className="flex-1">{s}</span>
                <span className="text-[12px] text-faint">Soon</span>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </>
  );
}
