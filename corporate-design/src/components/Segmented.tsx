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
      className={cn("no-scrollbar relative inline-flex max-w-full overflow-x-auto rounded-full bg-track p-1", className)}
    >
      <span
        ref={pill}
        aria-hidden
        className="absolute bottom-1 left-0 top-1 rounded-full bg-surface shadow-[0_2px_8px_-2px_rgba(17,26,61,0.18)]"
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
              "relative z-10 flex items-center gap-2 rounded-full px-4 py-1.5 text-[13.5px] whitespace-nowrap transition-colors duration-300",
              on ? "font-medium text-ink" : "text-muted hover:text-ink",
            )}
          >
            <span className="relative">
              {it.label}
              {on && <span className="absolute -bottom-1 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-alert" />}
            </span>
            {it.count != null && (
              <span
                className={cn(
                  "text-[12px] font-medium tabular transition-colors duration-300",
                  on ? "text-alert" : "text-muted",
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
