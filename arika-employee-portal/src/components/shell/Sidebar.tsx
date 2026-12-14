"use client";

import Link from "next/link";
import { ChevronDown, EllipsisVertical, Headphones, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { nav, type NavItem } from "./nav";

/* who is signed in to this portal */
const portal = {
  label: "Employee portal",
  org: "Nexora Tech",
  initials: "PN",
  name: "Priya Nair",
  role: "Sales Manager · Nexora",
};

/** small Arika mark used in the "Powered by" footer */
function ArikaMark() {
  return (
    <span className="inline-flex items-end gap-0.5" aria-label="Arika Travels">
      <svg viewBox="0 0 48 48" className="size-[22px]" aria-hidden>
        <path d="M27 2 L46 44 L31 35 L25 19 Z" fill="#e3262e" />
        <path d="M27 2 L2 40 L17 35 L25 19 Z" fill="#a8131b" />
        <path d="M6 33 L43 24 L39 31 L10 37 Z" fill="#ff4d55" opacity="0.9" />
      </svg>
      <span className="relative text-[19px] leading-none font-semibold tracking-[-0.04em] text-white">
        arika
        <span className="absolute -bottom-1.5 right-0 text-[5.5px] font-extrabold tracking-[0.08em] text-[#ff8a1f]">
          TRAVELS
        </span>
      </span>
    </span>
  );
}

/** focus the header search, which doubles as Ask Arika */
const askArika = () => window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", ctrlKey: true }));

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
          "fixed inset-y-0 left-0 z-50 no-scrollbar flex w-[240px] flex-col overflow-y-auto overscroll-contain rounded-r-[22px] px-3.5 pb-4 pt-6 text-white transition-transform duration-300 lg:translate-x-0",
          "bg-[radial-gradient(120%_50%_at_0%_0%,rgba(46,78,200,0.45),transparent_60%),linear-gradient(180deg,var(--color-side),var(--color-side-2))]",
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

        <div className="px-2 leading-tight">
          <div className="text-[20px] font-semibold tracking-[-0.01em]">Nexora</div>
          <div className="text-[12px] text-white/60">Travel by Arika</div>
        </div>

        <button className="mt-5 flex shrink-0 items-center gap-3 rounded-xl border border-white/15 bg-white/[0.05] px-2.5 py-2.5 text-left transition-colors hover:bg-white/[0.09]">
          <span className="grid size-8 place-items-center rounded-lg bg-brand text-[14px] font-semibold">N</span>
          <span className="flex-1 leading-tight">
            <span className="block text-[11.5px] text-white/65">{portal.label}</span>
            <span className="block text-[14px] font-semibold">{portal.org}</span>
          </span>
          <ChevronDown className="size-4 text-white/70" />
        </button>

        <button
          onClick={askArika}
          className="mt-4 flex h-10 shrink-0 items-center gap-2.5 rounded-xl border border-white/25 px-3 text-[14px] font-medium transition-colors hover:bg-white/[0.07]"
        >
          <Sparkles className="size-4" />
          <span className="flex-1 text-left">Ask Arika</span>
          <kbd className="rounded-md bg-white/10 px-1.5 py-0.5 text-[10.5px] font-medium text-white/75">⌘J</kbd>
        </button>

        <nav className="mt-2 flex-1">
          {nav.map((group, gi) => (
            <div key={gi} className="mt-1">
              {group.section && (
                <div className="px-2.5 pb-2 pt-5 text-[11px] font-semibold tracking-[0.12em] text-white/55 uppercase">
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
                          "group flex h-[42px] items-center gap-3 rounded-xl px-2 text-[15px] transition-all",
                          isActive
                            ? "bg-white font-semibold text-heading shadow-[0_8px_20px_-10px_rgba(0,0,0,0.5)]"
                            : "text-white/90 hover:bg-white/[0.07] hover:text-white",
                        )}
                      >
                        <span
                          className={cn(
                            "grid size-7 shrink-0 place-items-center rounded-lg transition-colors",
                            isActive ? "bg-brand/10 text-brand" : "bg-white/[0.08]",
                          )}
                        >
                          <item.icon className="size-4" strokeWidth={2} />
                        </span>
                        <span className="flex-1">{item.label}</span>
                        {item.badge != null && (
                          <span className="grid min-w-5 place-items-center rounded-full bg-alert px-1.5 text-[11px] leading-5 font-semibold text-white">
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

        <div className="mt-6 shrink-0 rounded-2xl bg-white/[0.07] p-3.5">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-full bg-[#eef2ff] text-[12px] font-semibold text-brand">
              {portal.initials}
            </span>
            <div className="min-w-0 flex-1 leading-tight">
              <div className="truncate text-[13.5px] font-medium">{portal.name}</div>
              <div className="text-[11.5px] leading-snug text-white/65">{portal.role}</div>
            </div>
            <button
              aria-label="Account menu"
              onClick={() => document.querySelector<HTMLButtonElement>('header [aria-haspopup="menu"]')?.click()}
              className="rounded-md p-1 text-white/70 hover:bg-white/10"
            >
              <EllipsisVertical className="size-4" />
            </button>
          </div>
          <Link
            href="mailto:support@arikatravels.com"
            className="mt-3 flex h-[34px] items-center justify-center gap-2 rounded-full bg-white text-[13px] font-medium text-brand transition-colors hover:bg-[#eef2ff]"
          >
            <Headphones className="size-4" /> Contact Support 24/7
          </Link>
          <div className="mt-3.5 flex items-center gap-2 px-1 text-[11.5px] text-white/65">
            Powered by <ArikaMark />
          </div>
        </div>
      </aside>
    </>
  );
}
