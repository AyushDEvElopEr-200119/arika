"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { cn } from "@/lib/cn";

export type SegmentItem = { label: string; count?: number };

/** Pill tab switcher with a GSAP-animated active indicator. */
export function Segmented({
  items,
  value,
  defaultValue = 0,
  onChange,
  className,
}: {
  items: SegmentItem[];
  value?: number;
  defaultValue?: number;
  onChange?: (index: number) => void;
  className?: string;
}) {
  const [inner, setInner] = useState(defaultValue);
  const active = value ?? inner;
  const wrap = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const first = useRef(true);

  useLayoutEffect(() => {
    const btn = wrap.current?.querySelectorAll<HTMLButtonElement>("button")[active];
    if (!btn || !pill.current) return;
    const to = { x: btn.offsetLeft, width: btn.offsetWidth };
    if (first.current) {
      gsap.set(pill.current, to);
      first.current = false;
    } else {
      gsap.to(pill.current, { ...to, duration: 0.45, ease: "power3.out" });
    }
  }, [active]);

  return (
    <div
      ref={wrap}
      role="tablist"
      className={cn("relative inline-flex rounded-xl border border-line bg-surface p-1", className)}
    >
      <span
        ref={pill}
        aria-hidden
        className="absolute bottom-1 left-0 top-1 rounded-lg bg-night shadow-[0_6px_16px_-8px_rgba(22,19,47,0.8)]"
      />
      {items.map((it, i) => {
        const on = i === active;
        return (
          <button
            key={it.label}
            role="tab"
            aria-selected={on}
            onClick={() => {
              setInner(i);
              onChange?.(i);
            }}
            className={cn(
              "relative z-10 flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-[13.5px] font-medium whitespace-nowrap transition-colors duration-300",
              on ? "text-white" : "text-muted hover:text-ink",
            )}
          >
            {it.label}
            {it.count != null && (
              <span
                className={cn(
                  "rounded-md px-1.5 text-[11px] leading-[18px] font-semibold transition-colors duration-300",
                  on ? "bg-brand text-white" : "bg-track text-muted",
                )}
              >
                {it.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
