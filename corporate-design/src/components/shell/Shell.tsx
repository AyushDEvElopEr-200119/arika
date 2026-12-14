"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Search } from "lucide-react";
import { HeaderActions } from "./HeaderActions";
import { Sidebar } from "./Sidebar";
import { activeItem, allNav } from "./nav";

export function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const active = activeItem(pathname);
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const search = useRef<HTMLInputElement>(null);

  // Ctrl/⌘ + K focuses the search box
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        search.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Preload every page as soon as the app opens, so clicks in the sidebar are instant.
  useEffect(() => {
    const warm = () => {
      for (const item of allNav) {
        router.prefetch(item.href);
        // the dev server compiles a page on first visit; request each once so it is ready
        if (process.env.NODE_ENV === "development") fetch(item.href).catch(() => {});
      }
    };
    const id = "requestIdleCallback" in window ? requestIdleCallback(warm) : setTimeout(warm, 300);
    return () => {
      if ("cancelIdleCallback" in window) cancelIdleCallback(id as number);
      else clearTimeout(id);
    };
  }, [router]);

  return (
    <div className="min-h-screen">
      <Sidebar active={active} open={open} onClose={() => setOpen(false)} />
      <div className="lg:pl-[240px]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
          <header className="flex items-center gap-3 pt-3.5">
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="grid size-10 place-items-center rounded-full border border-line bg-surface lg:hidden"
            >
              <Menu className="size-5" />
            </button>
            <label className="flex h-11 w-full min-w-0 max-w-[460px] items-center gap-3 rounded-full border border-line bg-surface px-4 shadow-[0_1px_2px_rgba(22,19,47,0.04)] focus-within:border-ink/25">
              <Search className="size-[18px] text-muted" />
              <input
                ref={search}
                key={active.href}
                placeholder={active.search}
                className="min-w-0 flex-1 bg-transparent text-[14px] outline-none placeholder:text-faint"
              />
              <kbd className="hidden rounded-md bg-track px-1.5 py-0.5 text-[11px] font-semibold text-muted sm:block">
                ⌘K
              </kbd>
            </label>

            <HeaderActions />
          </header>
          <main>{children}</main>
        </div>
      </div>
    </div>
  );
}
