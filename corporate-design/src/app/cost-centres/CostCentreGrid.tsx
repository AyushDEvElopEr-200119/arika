"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { BarChart3, Bell, UserRound, Users } from "lucide-react";
import { Avatar, Card, CardHeader, Pill } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { Tone } from "@/lib/tones";

type Health = "Watch" | "Healthy" | "At risk";
type CC = {
  code: string;
  name: string;
  spent: string;
  budget: string;
  pct: number;
  owner: string;
  trips: number;
  health: Health;
  breakdown: [string, string, number][];
  top: [string, string, Tone, string][];
};

const centres: CC[] = [
  { code: "CC-SALES-04", name: "Sales West", spent: "₹1.42 Cr", budget: "₹1.6 Cr", pct: 89, owner: "Rahul Shah", trips: 186, health: "Watch",
    breakdown: [["Flights", "₹86L", 61], ["Hotels", "₹38L", 27], ["Cabs & rail", "₹11L", 8], ["Visa & insurance", "₹7L", 5]],
    top: [["PN", "Priya Nair", "amber", "₹6.2L"], ["AT", "Aman Tiwari", "teal", "₹5.8L"], ["SK", "Sahil Khan", "violet", "₹4.9L"]] },
  { code: "CC-ENG-01", name: "Engineering", spent: "₹0.98 Cr", budget: "₹1.8 Cr", pct: 54, owner: "Anil Desai", trips: 92, health: "Healthy",
    breakdown: [["Flights", "₹52L", 53], ["Hotels", "₹31L", 32], ["Cabs & rail", "₹10L", 10], ["Visa & insurance", "₹5L", 5]],
    top: [["VM", "Vikram Mehta", "green", "₹4.1L"], ["RK", "Rohit Kapoor", "slate", "₹2.2L"], ["DS", "Divya Shah", "violet", "₹1.9L"]] },
  { code: "CC-LEAD-02", name: "Leadership", spent: "₹1.16 Cr", budget: "₹1.2 Cr", pct: 97, owner: "Vikram Rao", trips: 41, health: "At risk",
    breakdown: [["Flights", "₹78L", 67], ["Hotels", "₹29L", 25], ["Cabs & rail", "₹6L", 5], ["Visa & insurance", "₹3L", 3]],
    top: [["VR", "Vikram Rao", "green", "₹14.6L"], ["MI", "Meera Iyer", "red", "₹9.1L"], ["AD", "Anil Desai", "teal", "₹7.3L"]] },
  { code: "CC-OPS-03", name: "Operations", spent: "₹0.41 Cr", budget: "₹0.8 Cr", pct: 51, owner: "Karan Mehta", trips: 77, health: "Healthy",
    breakdown: [["Flights", "₹18L", 44], ["Hotels", "₹12L", 29], ["Cabs & rail", "₹9L", 22], ["Visa & insurance", "₹2L", 5]],
    top: [["KM", "Karan Mehta", "violet", "₹3.1L"], ["SP", "Sana Pillai", "amber", "₹2.4L"], ["JG", "Jai Gupta", "teal", "₹1.8L"]] },
  { code: "CC-MKT-05", name: "Marketing", spent: "₹0.29 Cr", budget: "₹0.6 Cr", pct: 48, owner: "Meera Iyer", trips: 38, health: "Healthy",
    breakdown: [["Flights", "₹14L", 48], ["Hotels", "₹10L", 34], ["Cabs & rail", "₹3L", 10], ["Visa & insurance", "₹2L", 8]],
    top: [["AK", "Ananya Kapoor", "violet", "₹3.6L"], ["TB", "Tara Bose", "red", "₹1.7L"], ["NR", "Nikhil Rao", "green", "₹1.2L"]] },
  { code: "CC-FIN-06", name: "Finance", spent: "₹0.34 Cr", budget: "₹0.4 Cr", pct: 85, owner: "Meera Iyer", trips: 29, health: "Watch",
    breakdown: [["Flights", "₹17L", 50], ["Hotels", "₹13L", 38], ["Cabs & rail", "₹3L", 9], ["Visa & insurance", "₹1L", 3]],
    top: [["NS", "Neha Singh", "amber", "₹1.4L"], ["RJ", "Ravi Joshi", "teal", "₹1.1L"], ["PM", "Pooja Menon", "violet", "₹0.9L"]] },
];

const healthTone: Record<Health, Tone> = { Watch: "amber", Healthy: "green", "At risk": "red" };
const barColor: Record<Health, string> = { Watch: "bg-warn", Healthy: "bg-ok", "At risk": "bg-danger" };
const breakdownColor = ["bg-brand", "bg-warn", "bg-violet", "bg-teal"];

export function CostCentreGrid() {
  const [sel, setSel] = useState(0);
  const side = useRef<HTMLDivElement>(null);
  const c = centres[sel];

  useGSAP(
    () => {
      gsap.from("[data-bd]", { scaleX: 0, transformOrigin: "0% 50%", duration: 0.6, stagger: 0.05, ease: "power3.out" });
      gsap.from("[data-tt]", { x: 10, autoAlpha: 0, duration: 0.3, stagger: 0.05 });
    },
    { scope: side, dependencies: [sel], revertOnUpdate: true },
  );

  return (
    <section className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-[1fr_330px]">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
        {centres.map((x, i) => (
          <button
            key={x.code}
            data-reveal
            onClick={() => setSel(i)}
            className={cn(
              "rounded-2xl border bg-surface p-4 text-left transition-all hover:-translate-y-0.5",
              i === sel
                ? "border-brand shadow-[0_0_0_1px_var(--color-brand),0_16px_32px_-22px_rgba(227,38,46,0.7)]"
                : "border-line hover:border-ink/20",
            )}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold tracking-[0.1em] text-muted uppercase">{x.code}</span>
              <Pill tone={healthTone[x.health]}>{x.health}</Pill>
            </div>
            <div className="mt-2 text-[17px] font-semibold">{x.name}</div>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="text-[21px] font-bold tabular">{x.spent}</span>
              <span className="text-[12px] text-faint">/ {x.budget}</span>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-track">
              <div data-grow-x className={cn("h-full rounded-full", barColor[x.health])} style={{ width: `${x.pct}%` }} />
            </div>
            <div className="mt-3 flex justify-between text-[12px] text-muted">
              <span className="flex items-center gap-1.5">
                <UserRound className="size-3.5" /> {x.owner}
              </span>
              <span>{x.trips} trips</span>
            </div>
          </button>
        ))}
      </div>

      <div ref={side} className="space-y-5">
        <Card>
          <CardHeader icon={BarChart3} title={`${c.name} · breakdown`} />
          <ul className="space-y-3.5">
            {c.breakdown.map(([label, amt, pct], k) => (
              <li key={label}>
                <div className="flex justify-between text-[13px]">
                  <span>{label}</span>
                  <b className="tabular">{amt}</b>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-track">
                  <div data-bd className={cn("h-full rounded-full", breakdownColor[k])} style={{ width: `${pct}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <CardHeader icon={Users} title="Top travellers" />
          <ul className="space-y-3">
            {c.top.map(([ini, name, tone, amt]) => (
              <li key={name} data-tt className="flex items-center gap-3 text-[13.5px]">
                <Avatar initials={ini} tone={tone} />
                <span className="flex-1 font-medium">{name}</span>
                <b className="tabular">{amt}</b>
              </li>
            ))}
          </ul>
        </Card>

        <div data-reveal className="rounded-2xl border border-brand/15 bg-gradient-to-br from-brand/[0.06] to-warn/[0.1] p-5">
          <h2 className="flex items-center gap-2 text-[15px] font-semibold text-brand">
            <Bell className="size-4.5" /> Budget alerts
          </h2>
          <p className="mt-2 text-[13px] leading-relaxed text-ink/80">
            Email owner at 80% · require L2 approval above 95% · block new bookings at 105% (override by Travel Admin).
          </p>
        </div>
      </div>
    </section>
  );
}
