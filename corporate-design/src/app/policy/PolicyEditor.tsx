"use client";

import { useState } from "react";
import {
  Building2,
  Car,
  ChevronRight,
  Clock,
  Layers,
  Plane,
  ReceiptText,
  ShieldCheck,
  TrainFront,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Button, Card, CardHeader, LinkAction, PageHeader, Pill, th, td } from "@/components/ui";
import { cn } from "@/lib/cn";

const groups: { label: string; icon: LucideIcon }[] = [
  { label: "Flights", icon: Plane },
  { label: "Hotels", icon: Building2 },
  { label: "Rail", icon: TrainFront },
  { label: "Cabs", icon: Car },
  { label: "Visa & insurance", icon: ShieldCheck },
  { label: "Approvals", icon: Layers },
  { label: "Per-diem & expenses", icon: ReceiptText },
  { label: "Grades & bands", icon: Users },
];

const bands = [
  ["L1–L3", "Economy", "Economy", "₹12,000", "₹60,000"],
  ["L4–L6", "Economy", "Premium economy", "₹20,000", "₹1,10,000"],
  ["L7–L8", "Economy / Flexi", "Business > 6h", "₹30,000", "₹2,40,000"],
  ["CXO", "Business", "Business", "—", "—"],
];

const hotelBands = [
  ["L1–L3", "3★", "3★", "₹6,000", "$150"],
  ["L4–L6", "4★", "4★", "₹9,000", "$220"],
  ["L7–L8", "5★", "4–5★", "₹14,000", "$320"],
  ["CXO", "5★", "5★", "—", "—"],
];

type Rule = { title: string; sub: string; value: string; on: boolean };

const initialRules: Rule[] = [
  { title: "Lowest logical fare", sub: "Show cheapest fare within ±₹1,500 and 2h of chosen flight", value: "±₹1,500", on: true },
  { title: "Advance purchase", sub: "Flag bookings made less than N days before travel", value: "7 days", on: true },
  { title: "Preferred airlines", sub: "Rank first and auto-apply corporate fares", value: "IndiGo · Akasa", on: true },
  { title: "Refundable fares only", sub: "Force refundable tickets for all grades", value: "Off", on: false },
  { title: "Block red-eye for L1–L3", sub: "Departures 00:00–05:00 need L2 approval", value: "On", on: true },
];

const routing = [
  { color: "bg-ok", title: "Within policy · ≤ ₹50,000", sub: "L1 reporting manager" },
  { color: "bg-warn", title: "> ₹50,000 or exception", sub: "L1 → L2 department head" },
  { color: "bg-brand", title: "International · CXO", sub: "L2 → Travel admin" },
];

export function PolicyEditor() {
  const [group, setGroup] = useState(0);
  const [rules, setRules] = useState(initialRules);
  const [saved, setSaved] = useState<string | null>(null);
  const dirty = rules.some((r, i) => r.on !== initialRules[i].on);
  const table = group === 1 ? hotelBands : bands;

  const toggle = (i: number) =>
    setRules((rs) =>
      rs.map((r, k) =>
        k === i ? { ...r, on: !r.on, value: r.value === "On" || r.value === "Off" ? (r.on ? "Off" : "On") : r.value } : r,
      ),
    );

  return (
    <>
      <PageHeader
        crumbs={<>Corporate <span>/</span> Travel Policy</>}
        title="Travel policy · v3"
        subtitle="Rules applied live to every search, booking and approval at Nexora"
        actions={
          <>
            <Pill tone="green">Published 1 Dec</Pill>
            <Button variant="outline">Preview as traveller</Button>
            <Button onClick={() => setSaved(new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }))}>
              Save draft v4
            </Button>
          </>
        }
      />

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-[200px_1fr] wide:grid-cols-[200px_1fr_270px]">
        <Card className="h-fit p-3">
          <div className="px-2 pb-2 pt-1 text-[11px] font-semibold tracking-[0.1em] text-muted uppercase">Rule groups</div>
          <ul className="grid grid-cols-2 gap-0.5 sm:grid-cols-4 xl:block xl:space-y-0.5">
            {groups.map((g, i) => (
              <li key={g.label}>
                <button
                  onClick={() => setGroup(i)}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13.5px] transition-colors",
                    i === group ? "bg-brand/[0.08] font-semibold text-brand" : "hover:bg-subtle",
                  )}
                >
                  <g.icon className="size-4 shrink-0" />
                  <span className="flex-1">{g.label}</span>
                  {i === group && <ChevronRight className="size-4" />}
                </button>
              </li>
            ))}
          </ul>
        </Card>

        <div className="min-w-0 space-y-5">
          <Card>
            <CardHeader
              icon={Users}
              title={group === 1 ? "Hotel star rating & caps by grade" : "Cabin class & fare caps by grade"}
              action={<LinkAction>Edit bands</LinkAction>}
            />
            <div className="overflow-x-auto rounded-xl border border-line">
              <table className="w-full min-w-[560px]">
                <thead className="bg-subtle">
                  <tr>
                    <th className={cn(th, "pl-4")}>Grade band</th>
                    <th className={th}>Domestic</th>
                    <th className={th}>International</th>
                    <th className={cn(th, "text-right")}>Dom. cap</th>
                    <th className={cn(th, "pr-4 text-right")}>Intl. cap</th>
                  </tr>
                </thead>
                <tbody>
                  {table.map((b) => (
                    <tr key={b[0]} className="border-t border-line">
                      <td className={cn(td, "pl-4 font-semibold")}>{b[0]}</td>
                      <td className={td}>{b[1]}</td>
                      <td className={td}>{b[2]}</td>
                      <td className={cn(td, "text-right tabular")}>{b[3]}</td>
                      <td className={cn(td, "pr-4 text-right tabular")}>{b[4]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <Card className="py-2">
            <ul className="divide-y divide-line">
              {rules.map((r, i) => (
                <li key={r.title} className="flex items-center gap-4 py-3.5">
                  <div className="min-w-0 flex-1 leading-tight">
                    <div className="text-[14.5px] font-semibold">{r.title}</div>
                    <div className="mt-0.5 text-[12px] text-muted">{r.sub}</div>
                  </div>
                  <span className="rounded-lg bg-subtle px-2.5 py-1 text-[13px] font-medium">{r.value}</span>
                  <button
                    role="switch"
                    aria-checked={r.on}
                    aria-label={r.title}
                    onClick={() => toggle(i)}
                    className={cn("relative h-6 w-11 shrink-0 rounded-full transition-colors", r.on ? "bg-brand" : "bg-track")}
                  >
                    <span className={cn("absolute top-0.5 size-5 rounded-full bg-[#fff] shadow transition-all", r.on ? "left-[22px]" : "left-0.5")} />
                  </button>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="space-y-5 lg:grid lg:grid-cols-2 lg:items-start lg:gap-5 lg:space-y-0 xl:col-span-2 wide:col-span-1 wide:block wide:space-y-5">
          <section data-reveal className="rounded-2xl hero-blue p-5 text-white">
            <h2 className="flex items-center gap-2.5 text-[17px] font-semibold">
              <Layers className="size-5" /> Approval routing
            </h2>
            <ul className="mt-4 space-y-2.5">
              {routing.map((r) => (
                <li key={r.title} className="relative overflow-hidden rounded-xl bg-white/[0.07] py-2.5 pl-4 pr-3">
                  <span className={cn("absolute inset-y-2 left-0 w-1 rounded-r", r.color)} />
                  <div className="text-[13.5px] font-semibold">{r.title}</div>
                  <div className="text-[11.5px] text-white/60">{r.sub}</div>
                </li>
              ))}
            </ul>
          </section>

          <Card>
            <CardHeader icon={Clock} title="Version history" />
            <ul className="space-y-3.5">
              {[
                { v: "v4 · draft", sub: saved ? `Saved today ${saved} by Rahul S.` : dirty ? "Unsaved changes" : "Edited today by Rahul S.", s: "Draft", tone: "slate" as const },
                { v: "v3", sub: "Published 1 Dec 2026", s: "Live", tone: "green" as const },
                { v: "v2", sub: "1 Jul – 30 Nov 2026", s: "Archived", tone: "slate" as const },
              ].map((x) => (
                <li key={x.v} className="flex items-center justify-between">
                  <div className="leading-tight">
                    <div className="text-[14px] font-semibold">{x.v}</div>
                    <div className={cn("text-[12px]", x.sub === "Unsaved changes" ? "text-[#d98200]" : "text-muted")}>{x.sub}</div>
                  </div>
                  <Pill tone={x.tone}>{x.s}</Pill>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>
    </>
  );
}
