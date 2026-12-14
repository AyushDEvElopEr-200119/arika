"use client";

import Link from "next/link";
import { ArrowRight, ChevronDown, Headphones, UserRound, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { Logo } from "./Logo";
import { nav, type NavItem } from "./nav";

export function Sidebar({
  active,
  open,
  onClose,
}: {
  active: NavItem;
  open: boolean;
  onClose: () => void;
}) {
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
          "fixed inset-y-0 left-0 z-50 no-scrollbar flex w-[248px] flex-col overflow-y-auto overscroll-contain bg-gradient-to-b from-side to-side-2 px-4 pb-5 pt-7 text-white transition-transform duration-300 lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <button
          onClick={onClose}
          aria-label="Close menu"
          className="absolute right-3 top-3 rounded-lg p-1.5 text-white/60 hover:bg-white/10 lg:hidden"
        >
          <X className="size-5" />
        </button>

        <div className="px-2">
          <Logo />
        </div>

        <button className="mt-7 flex shrink-0 items-center gap-3 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-3 text-left transition-colors hover:bg-white/[0.08]">
          <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-[#f59e0b] to-[#fbbf24]">
            <UserRound className="size-4.5" strokeWidth={2.4} />
          </span>
          <span className="flex-1 leading-tight">
            <span className="block text-[10px] font-semibold tracking-[0.1em] whitespace-nowrap text-white/70">
              EMPLOYEE PORTAL
            </span>
            <span className="block text-[14px] font-semibold">Nexora Tech</span>
          </span>
          <ChevronDown className="size-4 text-white/70" />
        </button>

        <nav className="mt-4 flex-1">
          {nav.map((group, gi) => (
            <div key={gi} className="mt-1">
              {group.section && (
                <div className="px-3 pb-2 pt-4 text-[11px] font-bold tracking-[0.12em] text-white/55 uppercase">
                  {group.section}
                </div>
              )}
              <ul className="space-y-1">
                {group.items.map((item) => {
                  const isActive = item.href === active.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        target={item.external ? "_self" : undefined}
                        onClick={onClose}
                        className={cn(
                          "group flex h-10 items-center gap-3 rounded-lg px-3 text-[14.5px] transition-all",
                          isActive
                            ? "bg-brand font-medium text-white shadow-[0_8px_24px_-6px_rgba(227,38,46,0.65)]"
                            : "text-white/85 hover:bg-white/[0.07] hover:text-white",
                        )}
                      >
                        <item.icon className="size-[18px] shrink-0" strokeWidth={2} />
                        <span className="flex-1">{item.label}</span>
                        {item.badge != null && (
                          <span
                            className={cn(
                              "rounded-full px-2 text-[11px] leading-5 font-bold",
                              isActive ? "bg-white/25 text-white" : "bg-warn text-white",
                            )}
                          >
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="mt-6 shrink-0 rounded-2xl border border-white/10 bg-white/[0.05] p-4 backdrop-blur">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-lg bg-white/10">
              <Headphones className="size-4.5" />
            </span>
            <div className="leading-tight">
              <div className="text-[14.5px] font-semibold">Need help?</div>
              <div className="text-[12.5px] text-white/70">Support team 24/7</div>
            </div>
          </div>
          <a
            href="mailto:support@arikatravels.com"
            className="mt-3 flex h-9 items-center justify-center gap-2 rounded-lg bg-brand text-[13.5px] font-semibold transition-colors hover:bg-brand-600"
          >
            Contact Support <ArrowRight className="size-4" />
          </a>
        </div>
        <p className="mt-4 shrink-0 px-2 text-[11.5px] text-white/55">© 2026 Arika Travels · v1.0</p>
      </aside>
    </>
  );
}
