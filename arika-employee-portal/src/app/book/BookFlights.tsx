"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  ArrowLeftRight,
  ArrowRight,
  Bus,
  Building2,
  BriefcaseBusiness,
  CalendarDays,
  Car,
  Check,
  ChevronDown,
  FileText,
  Filter,
  IndianRupee,
  MapPin,
  Palmtree,
  Plane,
  ShieldCheck,
  TrainFront,
  Umbrella,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Card, Pill } from "@/components/ui";
import { FlightPath } from "@/components/travel";
import { cn } from "@/lib/cn";
import type { Tone } from "@/lib/tones";

const categories: { label: string; icon: LucideIcon }[] = [
  { label: "Flights", icon: Plane },
  { label: "Hotels", icon: Building2 },
  { label: "Holidays", icon: Palmtree },
  { label: "Transfers", icon: Car },
  { label: "Bus", icon: Bus },
  { label: "Rail", icon: TrainFront },
  { label: "Insurance", icon: Umbrella },
  { label: "Visa", icon: FileText },
  { label: "Forex", icon: ArrowLeftRight },
  { label: "MICE & Groups", icon: Users },
];

type Airline = "IndiGo" | "Akasa Air" | "Emirates" | "Air India";
type Slot = "Early" | "Morning" | "Afternoon" | "Evening";

type Flight = {
  id: string;
  code: string;
  codeBg: string;
  airline: Airline;
  meta: string;
  dep: string;
  arr: string;
  slot: Slot;
  duration: string;
  stops: 0 | 1;
  stopLabel: string;
  price: number;
  inPolicy: boolean;
  tags: { label: string; tone: Tone }[];
  via: string;
};

const flights: Flight[] = [
  {
    id: "6E-1407", code: "6E", codeBg: "bg-[#a3161f]", airline: "IndiGo", meta: "6E-1407 · A320neo",
    dep: "06:15", arr: "08:05", slot: "Morning", duration: "3h 20m", stops: 0, stopLabel: "Non-stop",
    price: 16980, inPolicy: true, tags: [{ label: "In policy", tone: "green" }, { label: "Best value", tone: "violet" }], via: "IndiGo Direct",
  },
  {
    id: "QP-1563", code: "QP", codeBg: "bg-warn", airline: "Akasa Air", meta: "QP-1563 · B737 MAX",
    dep: "09:40", arr: "11:35", slot: "Morning", duration: "3h 25m", stops: 0, stopLabel: "Non-stop",
    price: 17450, inPolicy: true, tags: [{ label: "In policy · Refundable", tone: "green" }], via: "Akasa Direct",
  },
  {
    id: "EK-505", code: "EK", codeBg: "bg-brand", airline: "Emirates", meta: "EK-505 · B777",
    dep: "04:30", arr: "06:20", slot: "Early", duration: "3h 20m", stops: 0, stopLabel: "Non-stop",
    price: 26200, inPolicy: false, tags: [{ label: "Out of policy · +₹6,200", tone: "red" }], via: "Amadeus",
  },
  {
    id: "AI-983", code: "AI", codeBg: "bg-night", airline: "Air India", meta: "AI-983 · A321",
    dep: "13:05", arr: "16:55", slot: "Afternoon", duration: "5h 20m", stops: 1, stopLabel: "1 stop · AUH",
    price: 14210, inPolicy: true, tags: [{ label: "Needs L1 approval", tone: "amber" }, { label: "Cheapest", tone: "violet" }], via: "Riya API",
  },
];

const airlines: Airline[] = ["IndiGo", "Akasa Air", "Emirates", "Air India"];
const slots: { label: Slot; range: string }[] = [
  { label: "Early", range: "00–06" },
  { label: "Morning", range: "06–12" },
  { label: "Afternoon", range: "12–18" },
  { label: "Evening", range: "18–24" },
];

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

function Checkbox({ checked, onChange, label, aside }: { checked: boolean; onChange: () => void; label: string; aside?: string }) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 py-1 text-[13.5px]">
      <span
        className={cn(
          "grid size-[18px] place-items-center rounded-[5px] border transition-colors",
          checked ? "border-brand bg-brand text-white" : "border-line bg-surface",
        )}
      >
        {checked && <Check className="size-3" strokeWidth={3.4} />}
      </span>
      <input type="checkbox" className="sr-only" checked={checked} onChange={onChange} />
      <span className="flex-1">{label}</span>
      {aside && <span className="text-[12px] text-faint tabular">{aside}</span>}
    </label>
  );
}

export function BookFlights() {
  const [category, setCategory] = useState(0);
  const [from, setFrom] = useState({ code: "BOM", city: "Mumbai", name: "Chhatrapati Shivaji Intl" });
  const [to, setTo] = useState({ code: "DXB", city: "Dubai", name: "Dubai International" });
  const [inPolicyOnly, setInPolicyOnly] = useState(false);
  const [stops, setStops] = useState({ 0: true, 1: true });
  const [picked, setPicked] = useState<Record<Airline, boolean>>({ IndiGo: true, "Akasa Air": true, Emirates: true, "Air India": true });
  const [times, setTimes] = useState<Set<Slot>>(new Set());
  const [refundable, setRefundable] = useState(true);
  const [selected, setSelected] = useState("6E-1407");
  const [sort, setSort] = useState<"best" | "price">("best");
  const list = useRef<HTMLDivElement>(null);
  const swap = useRef<HTMLButtonElement>(null);

  const visible = useMemo(() => {
    const out = flights.filter(
      (f) =>
        (!inPolicyOnly || f.inPolicy) &&
        stops[f.stops] &&
        picked[f.airline] &&
        (times.size === 0 || times.has(f.slot)),
    );
    return sort === "price" ? [...out].sort((a, b) => a.price - b.price) : out;
  }, [inPolicyOnly, stops, picked, times, sort]);

  useGSAP(
    () => {
      gsap.from("[data-flight]", { y: 12, autoAlpha: 0, duration: 0.35, stagger: 0.04, ease: "power2.out" });
    },
    { scope: list, dependencies: [visible.length, sort], revertOnUpdate: true },
  );

  const swapPlaces = () => {
    setFrom(to);
    setTo(from);
    if (swap.current) gsap.fromTo(swap.current, { rotate: 0 }, { rotate: 180, duration: 0.4, ease: "power2.out" });
  };

  const field = "flex-1 rounded-xl border border-line px-3.5 py-2.5 min-w-[150px]";
  const label = "flex items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.1em] text-muted uppercase";

  return (
    <>
      <div data-reveal className="flex flex-wrap gap-2">
        {categories.map((c, i) => (
          <button
            key={c.label}
            onClick={() => setCategory(i)}
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-[13.5px] font-medium whitespace-nowrap transition-all",
              i === category
                ? "border-night bg-night text-white shadow-[0_8px_18px_-10px_rgba(22,19,47,0.8)]"
                : "border-line bg-surface hover:border-ink/25",
            )}
          >
            <c.icon className="size-4" /> {c.label}
          </button>
        ))}
      </div>

      <Card className="mt-4 flex flex-wrap items-stretch gap-3 p-4">
        <div className={field}>
          <div className={label}><Plane className="size-3" /> From</div>
          <div className="mt-1 text-[16px] font-bold">{from.code} · {from.city}</div>
          <div className="text-[11.5px] text-muted">{from.name}</div>
        </div>
        <button
          ref={swap}
          onClick={swapPlaces}
          aria-label="Swap origin and destination"
          className="grid size-9 shrink-0 place-items-center self-center rounded-full border border-line bg-surface text-brand transition-colors hover:bg-brand/5"
        >
          <ArrowLeftRight className="size-4" />
        </button>
        <div className={field}>
          <div className={label}><MapPin className="size-3" /> To</div>
          <div className="mt-1 text-[16px] font-bold">{to.code} · {to.city}</div>
          <div className="text-[11.5px] text-muted">{to.name}</div>
        </div>
        <div className={field}>
          <div className={label}><CalendarDays className="size-3" /> Depart</div>
          <div className="mt-1 text-[16px] font-bold">Mon, 14 Dec</div>
          <div className="text-[11.5px] text-muted">Return · Thu, 17 Dec</div>
        </div>
        <div className={field}>
          <div className={label}><Users className="size-3" /> Travellers</div>
          <div className="mt-1 text-[16px] font-bold">2 · Economy</div>
          <div className="text-[11.5px] text-muted">Rahul S., Priya N.</div>
        </div>
        <div className={field}>
          <div className={label}><BriefcaseBusiness className="size-3" /> Purpose</div>
          <div className="mt-1 text-[16px] font-bold">Client meeting</div>
          <div className="text-[11.5px] text-muted">Cost centre CC-SALES-04</div>
        </div>
        <button className="inline-flex min-h-[64px] items-center gap-2 rounded-xl bg-brand px-6 text-[15px] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(227,38,46,0.7)] transition-all hover:bg-brand-600 active:scale-[0.98]">
          Search <ArrowRight className="size-4" />
        </button>
      </Card>

      <section className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-[236px_1fr]">
        <Card className="h-fit p-5">
          <h2 className="flex items-center gap-2 text-[16px] font-semibold">
            <Filter className="size-4.5" /> Filters
          </h2>
          <button
            onClick={() => setInPolicyOnly((v) => !v)}
            aria-pressed={inPolicyOnly}
            className="mt-4 flex w-full items-center gap-2 rounded-xl bg-ok/10 px-3.5 py-2.5 text-[13.5px] font-medium text-ok"
          >
            <ShieldCheck className="size-4" />
            <span className="flex-1 text-left">In-policy only</span>
            <span className={cn("relative h-5 w-9 rounded-full transition-colors", inPolicyOnly ? "bg-brand" : "bg-track")}>
              <span className={cn("absolute top-0.5 size-4 rounded-full bg-[#fff] shadow transition-all", inPolicyOnly ? "left-[18px]" : "left-0.5")} />
            </span>
          </button>

          <div className="mt-5 text-[11px] font-semibold tracking-[0.1em] text-muted uppercase">Stops</div>
          <div className="mt-1.5">
            <Checkbox checked={stops[0]} onChange={() => setStops((s) => ({ ...s, 0: !s[0] }))} label="Non-stop" aside="₹16,980" />
            <Checkbox checked={stops[1]} onChange={() => setStops((s) => ({ ...s, 1: !s[1] }))} label="1 stop" aside="₹14,210" />
          </div>

          <div className="mt-4 text-[11px] font-semibold tracking-[0.1em] text-muted uppercase">Airlines</div>
          <div className="mt-1.5">
            {airlines.map((a) => (
              <Checkbox
                key={a}
                checked={picked[a]}
                onChange={() => setPicked((p) => ({ ...p, [a]: !p[a] }))}
                label={a}
                aside={String(flights.filter((f) => f.airline === a).length)}
              />
            ))}
          </div>

          <div className="mt-4 text-[11px] font-semibold tracking-[0.1em] text-muted uppercase">Departure</div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {slots.map((s) => {
              const on = times.has(s.label);
              return (
                <button
                  key={s.label}
                  onClick={() =>
                    setTimes((prev) => {
                      const next = new Set(prev);
                      if (next.has(s.label)) next.delete(s.label);
                      else next.add(s.label);
                      return next;
                    })
                  }
                  className={cn(
                    "rounded-xl border py-2 text-center transition-colors",
                    on ? "border-brand bg-brand/[0.07] text-brand" : "border-line hover:border-ink/25",
                  )}
                >
                  <div className="text-[13px] font-medium">{s.label}</div>
                  <div className={cn("text-[11px]", on ? "text-brand/70" : "text-faint")}>{s.range}</div>
                </button>
              );
            })}
          </div>

          <div className="mt-4 text-[11px] font-semibold tracking-[0.1em] text-muted uppercase">Fare type</div>
          <div className="mt-1.5">
            <Checkbox checked={refundable} onChange={() => setRefundable((v) => !v)} label="Refundable · Corporate" />
          </div>
        </Card>

        <div className="min-w-0">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="text-[16px] font-semibold">{visible.length} flights</span>
            <span className="text-[13px] text-muted">
              · {visible.filter((f) => f.inPolicy).length} in policy · fares rechecked 2 min ago
            </span>
            <button
              onClick={() => setSort((s) => (s === "best" ? "price" : "best"))}
              className="ml-auto inline-flex h-9 items-center gap-1.5 rounded-xl border border-line bg-surface px-3 text-[13px] font-medium transition-colors hover:border-ink/25"
            >
              Sort: {sort === "best" ? "Best value" : "Lowest price"} <ChevronDown className="size-4 text-muted" />
            </button>
          </div>

          <div ref={list} className="space-y-3">
            {visible.map((f) => {
              const on = f.id === selected;
              return (
                <article
                  key={f.id}
                  data-flight
                  className={cn(
                    "rounded-2xl border bg-surface px-5 py-4 transition-all",
                    on
                      ? "border-brand shadow-[0_0_0_1px_var(--color-brand),0_16px_32px_-20px_rgba(227,38,46,0.6)]"
                      : "border-line hover:border-ink/20",
                  )}
                >
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                    <span className={cn("grid size-11 place-items-center rounded-xl text-[13px] font-bold text-white", f.codeBg)}>
                      {f.code}
                    </span>
                    <div className="w-[120px] leading-tight">
                      <div className="text-[15px] font-semibold">{f.airline}</div>
                      <div className="text-[11.5px] text-muted">{f.meta}</div>
                    </div>
                    <div className="text-center leading-tight">
                      <div className="text-[20px] font-bold tabular">{f.dep}</div>
                      <div className="text-[11.5px] text-muted">BOM · T2</div>
                    </div>
                    <FlightPath
                      duration={f.duration}
                      stops={f.stopLabel}
                      stopsTone={f.stops ? "amber" : "green"}
                      className="min-w-[160px]"
                    />
                    <div className="text-center leading-tight">
                      <div className="text-[20px] font-bold tabular">{f.arr}</div>
                      <div className="text-[11.5px] text-muted">DXB · T1</div>
                    </div>
                    <div className="ml-auto text-right leading-tight">
                      <div className="text-[20px] font-bold tabular">{inr(f.price)}</div>
                      <div className="text-[11.5px] text-muted">per traveller</div>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-line pt-3">
                    {f.tags.map((t) => (
                      <Pill key={t.label} tone={t.tone}>{t.label}</Pill>
                    ))}
                    <span className="ml-auto text-[11.5px] text-faint">{f.via}</span>
                    <button
                      onClick={() => setSelected(f.id)}
                      className={cn(
                        "inline-flex h-8 items-center gap-1.5 rounded-lg px-3.5 text-[13px] font-semibold transition-all",
                        on ? "bg-brand text-white" : "border border-line bg-surface hover:border-ink/25",
                      )}
                    >
                      {on && <Check className="size-3.5" strokeWidth={3} />}
                      {on ? "Selected" : "Select"}
                    </button>
                  </div>
                </article>
              );
            })}
            {visible.length === 0 && (
              <Card className="py-12 text-center text-[14px] text-muted">
                No flights match these filters.
              </Card>
            )}
          </div>

          {flights.some((f) => f.id === selected) && (
            <div className="mt-4 flex flex-wrap items-center gap-3 rounded-2xl bg-night px-5 py-3.5 text-white">
              <IndianRupee className="size-4 text-white/60" />
              <span className="text-[13.5px]">
                {selected} selected · {inr((flights.find((f) => f.id === selected)?.price ?? 0) * 2)} for 2 travellers
              </span>
              <button className="ml-auto inline-flex h-9 items-center gap-2 rounded-xl bg-brand px-4 text-[13.5px] font-semibold transition-colors hover:bg-brand-600">
                Continue to booking <ArrowRight className="size-4" />
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
