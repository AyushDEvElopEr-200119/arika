"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import gsap from "gsap";
import {
  Bell,
  CheckCheck,
  ChevronDown,
  CircleUser,
  Headphones,
  IndianRupee,
  LogOut,
  Moon,
  RefreshCw,
  Settings,
  Sun,
  Ticket,
  TriangleAlert,
  Users,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { soft, type Tone } from "@/lib/tones";

/* ---------- shared popover behaviour ---------- */

function usePopover() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    if (panel.current) {
      gsap.fromTo(
        panel.current,
        { autoAlpha: 0, y: -8, scale: 0.97 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.22, ease: "power2.out" },
      );
    }
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return { open, setOpen, root, panel };
}

const panelClass =
  "absolute right-0 top-[calc(100%+10px)] z-50 origin-top-right rounded-2xl border border-line bg-surface shadow-[0_24px_60px_-20px_rgba(22,19,47,0.45)]";

/* ---------- theme ---------- */

// the theme lives on <html class="dark">, so read it as an external store
function subscribeTheme(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => mo.disconnect();
}

function useTheme() {
  const dark = useSyncExternalStore(
    subscribeTheme,
    () => document.documentElement.classList.contains("dark"),
    () => false,
  );
  const toggle = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  };
  return { dark, toggle };
}

function ThemeToggle({ dark, toggle }: { dark: boolean; toggle: () => void }) {
  const icon = useRef<HTMLSpanElement>(null);
  return (
    <button
      onClick={() => {
        toggle();
        if (icon.current) gsap.fromTo(icon.current, { rotate: -90, scale: 0.6 }, { rotate: 0, scale: 1, duration: 0.4, ease: "back.out(2)" });
      }}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
      className="hidden size-10 place-items-center rounded-full border border-line bg-surface text-ink/80 transition-colors hover:text-ink sm:grid"
    >
      <span ref={icon} className="grid place-items-center">
        {dark ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" />}
      </span>
    </button>
  );
}

/* ---------- notifications ---------- */

type Note = { id: number; icon: LucideIcon; tone: Tone; title: string; sub: string; time: string; href: string };

const initialNotes: Note[] = [
  { id: 1, icon: TriangleAlert, tone: "red", title: "SLA breach · REF-0388", sub: "Refund · Arcadia Retail", time: "18m", href: "/control-tower" },
  { id: 2, icon: RefreshCw, tone: "red", title: "AMD-1042 reissue awaiting payment", sub: "Ops · Karan M.", time: "24m", href: "/operations" },
  { id: 3, icon: Users, tone: "amber", title: "Credit limit request · Zenith Pharma", sub: "Approvals · 2h left", time: "41m", href: "/approvals" },
  { id: 4, icon: IndianRupee, tone: "violet", title: "₹6.1L received · INV-1121", sub: "Razorpay · Nexora", time: "1h", href: "/finance" },
  { id: 5, icon: Ticket, tone: "green", title: "BK-24622 ticketed · Nexora", sub: "IndiGo 6E-1407 · Priya N.", time: "2h", href: "/sales" },
];

function Notifications() {
  const { open, setOpen, root, panel } = usePopover();
  const [unread, setUnread] = useState<Set<number>>(() => new Set([1, 2, 3]));

  return (
    <div ref={root} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={`Notifications${unread.size ? ` (${unread.size} unread)` : ""}`}
        aria-expanded={open}
        className={cn(
          "relative grid size-10 place-items-center rounded-full border bg-surface text-ink/80 transition-colors hover:text-ink",
          open ? "border-brand/50 text-brand" : "border-line",
        )}
      >
        <Bell className="size-[18px]" />
        {unread.size > 0 && (
          <span className="absolute right-2.5 top-2 size-2 rounded-full bg-brand ring-2 ring-surface" />
        )}
      </button>

      {open && (
        <div ref={panel} role="dialog" aria-label="Notifications" className={cn(panelClass, "w-[360px] max-w-[calc(100vw-2rem)]")}>
          <div className="flex items-center justify-between border-b border-line px-4 py-3.5">
            <div className="flex items-center gap-2">
              <span className="text-[15px] font-semibold">Notifications</span>
              {unread.size > 0 && (
                <span className="rounded-full bg-brand px-2 text-[11px] leading-5 font-bold text-white">
                  {unread.size} new
                </span>
              )}
            </div>
            <button
              onClick={() => setUnread(new Set())}
              disabled={unread.size === 0}
              className="flex items-center gap-1 text-[12.5px] font-semibold text-brand disabled:text-faint"
            >
              <CheckCheck className="size-4" /> Mark all read
            </button>
          </div>
          <ul className="max-h-[360px] overflow-y-auto p-2" data-lenis-prevent>
            {initialNotes.map((n) => {
              const isNew = unread.has(n.id);
              return (
                <li key={n.id}>
                  <Link
                    href={n.href}
                    onClick={() => {
                      setUnread((prev) => {
                        const next = new Set(prev);
                        next.delete(n.id);
                        return next;
                      });
                      setOpen(false);
                    }}
                    className={cn(
                      "flex items-start gap-3 rounded-xl px-2.5 py-2.5 transition-colors hover:bg-subtle",
                      isNew && "bg-brand/[0.04]",
                    )}
                  >
                    <span className={cn("grid size-8 shrink-0 place-items-center rounded-lg", soft[n.tone])}>
                      <n.icon className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={cn("block text-[13.5px]", isNew ? "font-semibold" : "font-medium")}>
                        {n.title}
                      </span>
                      <span className="block text-[12px] text-muted">{n.sub}</span>
                    </span>
                    <span className="flex flex-col items-end gap-1.5 pt-0.5">
                      <span className="text-[11px] text-faint">{n.time}</span>
                      {isNew && <span className="size-2 rounded-full bg-brand" />}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            href="/control-tower"
            onClick={() => setOpen(false)}
            className="block border-t border-line py-3 text-center text-[13px] font-semibold text-brand hover:bg-subtle"
          >
            Open Control Tower
          </Link>
        </div>
      )}
    </div>
  );
}

/* ---------- profile ---------- */

function ProfileMenu({ dark, toggle }: { dark: boolean; toggle: () => void }) {
  const { open, setOpen, root, panel } = usePopover();
  const [signedOut, setSignedOut] = useState(false);

  const item =
    "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-[13.5px] transition-colors hover:bg-subtle";

  return (
    <div ref={root} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="flex items-center gap-2.5 rounded-full py-0.5 pl-0.5 pr-2 transition-colors hover:bg-surface"
      >
        <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-brand to-[#b5141c] text-[13px] font-bold text-white">
          AS
        </span>
        <span className="hidden text-left leading-tight md:block">
          <span className="block text-[14px] font-semibold">Ayush Srivastava</span>
          <span className="block text-[12.5px] text-muted">Platform Admin</span>
        </span>
        <ChevronDown
          className={cn("hidden size-4 text-muted transition-transform duration-300 md:block", open && "rotate-180")}
        />
      </button>

      {open && (
        <div ref={panel} role="menu" className={cn(panelClass, "w-[260px] p-2")}>
          <div className="flex items-center gap-3 px-3 py-2.5">
            <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-brand to-[#b5141c] text-[13px] font-bold text-white">
              AS
            </span>
            <div className="leading-tight">
              <div className="text-[14px] font-semibold">Ayush Srivastava</div>
              <div className="text-[12px] text-muted">Platform Admin · Arika CBOS</div>
            </div>
          </div>
          <div className="my-1.5 h-px bg-line" />
          <button role="menuitem" className={item} onClick={() => setOpen(false)}>
            <CircleUser className="size-4 text-muted" /> My profile
          </button>
          <button role="menuitem" className={item} onClick={() => setOpen(false)}>
            <Settings className="size-4 text-muted" /> Account settings
          </button>
          <button role="menuitem" className={item} onClick={toggle}>
            {dark ? <Sun className="size-4 text-muted" /> : <Moon className="size-4 text-muted" />}
            <span className="flex-1">Dark mode</span>
            <span
              className={cn(
                "relative h-5 w-9 rounded-full transition-colors",
                dark ? "bg-brand" : "bg-track",
              )}
            >
              <span
                className={cn(
                  "absolute top-0.5 size-4 rounded-full bg-[#fff] shadow transition-all",
                  dark ? "left-[18px]" : "left-0.5",
                )}
              />
            </span>
          </button>
          <a role="menuitem" href="mailto:support@arikatravels.com" className={item}>
            <Headphones className="size-4 text-muted" /> Help &amp; support
          </a>
          <div className="my-1.5 h-px bg-line" />
          <button
            role="menuitem"
            className={cn(item, "text-brand hover:bg-brand/[0.07]")}
            onClick={() => setSignedOut(true)}
          >
            <LogOut className="size-4" /> {signedOut ? "Sign-in not connected yet" : "Sign out"}
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------- header cluster ---------- */

export function HeaderActions() {
  const theme = useTheme();
  return (
    <div className="ml-auto flex items-center gap-3">
      <ThemeToggle {...theme} />
      <Notifications />
      <ProfileMenu {...theme} />
    </div>
  );
}
