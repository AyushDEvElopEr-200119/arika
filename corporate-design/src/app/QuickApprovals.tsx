"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { Check, Layers, Undo2, X } from "lucide-react";
import { Avatar, Card, CardHeader, LinkAction, Pill } from "@/components/ui";
import type { Tone } from "@/lib/tones";

type Item = { id: string; initials: string; tone: Tone; name: string; trip: string; amount: string; flag: string; flagTone: Tone };

const items: Item[] = [
  { id: "a", initials: "PN", tone: "amber", name: "Priya Nair", trip: "BOM → BLR · 18 Dec", amount: "₹18,240", flag: "Within policy", flagTone: "green" },
  { id: "b", initials: "AT", tone: "teal", name: "Aman Tiwari", trip: "DEL → SIN · 4 Jan", amount: "₹1,12,400", flag: "Over fare cap +₹8,600", flagTone: "red" },
  { id: "c", initials: "KM", tone: "violet", name: "Karan Mehta", trip: "Hotel · Pune · 2N", amount: "₹21,600", flag: "Non-preferred hotel", flagTone: "amber" },
];

export function QuickApprovals() {
  const [done, setDone] = useState<Record<string, "approved" | "rejected">>({});
  const rows = useRef<Record<string, HTMLLIElement | null>>({});

  const decide = (id: string, d: "approved" | "rejected") => {
    const el = rows.current[id];
    if (el) gsap.fromTo(el, { scale: 0.98 }, { scale: 1, duration: 0.35, ease: "back.out(2)" });
    setDone((s) => ({ ...s, [id]: d }));
  };

  const left = items.length - Object.keys(done).length + 1;

  return (
    <Card>
      <CardHeader icon={Layers} title="Awaiting your approval" action={<LinkAction href="/approvals">All {left}</LinkAction>} />
      <ul className="space-y-2.5">
        {items.map((it) => {
          const d = done[it.id];
          return (
            <li
              key={it.id}
              ref={(el) => {
                rows.current[it.id] = el;
              }}
              className="rounded-xl bg-subtle px-3.5 py-3"
            >
              <div className="flex items-center gap-3">
                <Avatar initials={it.initials} tone={it.tone} className="size-9" />
                <div className="min-w-0 flex-1 leading-tight">
                  <div className="text-[14px] font-semibold">{it.name}</div>
                  <div className="text-[11.5px] text-muted">{it.trip}</div>
                </div>
                <span className="text-[15px] font-bold tabular">{it.amount}</span>
              </div>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <Pill tone={it.flagTone}>{it.flag}</Pill>
                {d ? (
                  <span className="ml-auto flex items-center gap-2 text-[12.5px] font-semibold">
                    <span className={d === "approved" ? "text-ok" : "text-danger"}>
                      {d === "approved" ? <Check className="mr-1 inline size-3.5" /> : <X className="mr-1 inline size-3.5" />}
                      {d === "approved" ? "Approved" : "Rejected"}
                    </span>
                    <button
                      onClick={() =>
                        setDone((s) => {
                          const next = { ...s };
                          delete next[it.id];
                          return next;
                        })
                      }
                      className="inline-flex items-center gap-1 text-muted hover:text-ink"
                    >
                      <Undo2 className="size-3.5" /> Undo
                    </button>
                  </span>
                ) : (
                  <span className="ml-auto flex gap-2">
                    <button
                      onClick={() => decide(it.id, "rejected")}
                      className="h-7 rounded-lg border border-line bg-surface px-3 text-[12.5px] font-semibold transition-colors hover:border-brand/50 hover:text-brand"
                    >
                      Reject
                    </button>
                    <button
                      onClick={() => decide(it.id, "approved")}
                      className="h-7 rounded-lg bg-brand px-3 text-[12.5px] font-semibold text-white transition-colors hover:bg-brand-600"
                    >
                      Approve
                    </button>
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
