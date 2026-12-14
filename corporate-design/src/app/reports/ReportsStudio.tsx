"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  BarChart3,
  Check,
  ChevronDown,
  Clock,
  FileText,
  Globe,
  Lock,
  Mail,
  Target,
  TrendingUp,
  TriangleAlert,
  Download,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Button, Card, CardHeader, PageHeader, th, td } from "@/components/ui";
import { Segmented } from "@/components/Segmented";
import { Legend, StackedBars } from "@/components/charts";
import { cn } from "@/lib/cn";

const library: { label: string; icon: LucideIcon }[] = [
  { label: "Spend overview", icon: BarChart3 },
  { label: "Policy compliance", icon: ShieldCheck },
  { label: "Cost centre vs budget", icon: Target },
  { label: "Traveller activity", icon: Users },
  { label: "Savings & missed savings", icon: TrendingUp },
  { label: "Destinations & routes", icon: Globe },
  { label: "GST & invoices", icon: FileText },
  { label: "Exceptions log", icon: TriangleAlert },
];

const months = ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const base = [
  [36, 16, 6],
  [42, 18, 8],
  [32, 14, 6],
  [44, 20, 6],
  [50, 22, 7],
  [54, 23, 7],
  [42, 19, 8],
  [60, 25, 9],
  [48, 20, 7],
];
const series = [
  { label: "Flights", color: "#d72631" },
  { label: "Hotels", color: "#f2a31f" },
  { label: "Other", color: "#7c3aed" },
];

const filters = {
  Period: ["Apr – Dec 2026", "Q3 FY27", "Last 30 days"],
  "Cost centre": ["All", "Sales West", "Engineering", "Leadership"],
  Service: ["All", "Flights", "Hotels", "Other"],
  Grade: ["All", "L1–L3", "L4–L6", "L7–L8", "CXO"],
};
type FilterKey = keyof typeof filters;

const scheduled = [
  { title: "Monthly spend", sub: "1st · 09:00 · CFO, Finance" },
  { title: "Weekly exceptions", sub: "Mon · 08:00 · Dept heads" },
  { title: "Quarterly savings", sub: "Quarter end · Leadership" },
];

function FilterChip({ k, value, onPick }: { k: FilterKey; value: string; onPick: (v: string) => void }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);
  return (
    <div ref={root} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-line bg-surface px-3 text-[13px] transition-colors hover:border-ink/25"
      >
        <span className="text-muted">{k}:</span> <b>{value}</b>
        <ChevronDown className={cn("size-4 text-muted transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <ul className="absolute left-0 top-11 z-30 min-w-[170px] rounded-xl border border-line bg-surface p-1.5 shadow-[0_18px_40px_-18px_rgba(22,19,47,0.45)]">
          {filters[k].map((o) => (
            <li key={o}>
              <button
                onClick={() => {
                  onPick(o);
                  setOpen(false);
                }}
                className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[13px] hover:bg-subtle"
              >
                {o} {o === value && <Check className="size-3.5 text-brand" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function ReportsStudio() {
  const [report, setReport] = useState(0);
  const [view, setView] = useState(0);
  const [f, setF] = useState<Record<FilterKey, string>>({ Period: "Apr – Dec 2026", "Cost centre": "All", Service: "All", Grade: "All" });
  const [exported, setExported] = useState<string | null>(null);
  const chart = useRef<HTMLDivElement>(null);
  const firstRun = useRef(true);

  // scale the sample data by the chosen filters so the chart visibly responds
  const ccScale = { All: 1, "Sales West": 0.31, Engineering: 0.21, Leadership: 0.25 }[f["Cost centre"]] ?? 1;
  const gradeScale = f.Grade === "All" ? 1 : 0.35;
  const data = base.map((row) =>
    row.map((v, k) => (f.Service === "All" || series[k].label === f.Service ? +(v * ccScale * gradeScale).toFixed(1) : 0.001)),
  );
  const max = Math.max(...data.map((r) => r.reduce((a, b) => a + b, 0))) * 1.12;
  const total = data.flat().reduce((a, b) => a + b, 0);

  useGSAP(
    () => {
      // the page wrapper animates the first render; this replays on filter/view changes
      if (firstRun.current) {
        firstRun.current = false;
        return;
      }
      gsap.fromTo("[data-grow-y]", { scaleY: 0 }, { scaleY: 1, transformOrigin: "50% 100%", duration: 0.6, stagger: 0.04, ease: "power3.out" });
      gsap.fromTo("tr[data-row]", { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.03 });
    },
    { scope: chart, dependencies: [JSON.stringify(f), view, report], revertOnUpdate: true },
  );

  const stats = [
    { label: "Total spend", value: `₹${((total / 100) * 1.8).toFixed(1)} Cr`, sub: "↑ 9% YoY", tone: "text-brand" },
    { label: "Trips", value: Math.round(1284 * ccScale * gradeScale).toLocaleString("en-IN"), sub: "↑ 14%", tone: "text-ok" },
    { label: "Avg trip cost", value: "₹35,800", sub: "↓ 4%", tone: "text-ok" },
    { label: "Savings captured", value: `₹${Math.round(38 * ccScale * gradeScale)}L`, sub: "8.3% of spend", tone: "text-ok" },
  ];

  return (
    <>
      <PageHeader
        crumbs={<>Corporate <span>/</span> Reports</>}
        title="Reports"
        subtitle="Ready-made and scheduled reports for finance, HR and leadership"
        actions={
          <>
            <Button variant="outline">Schedule</Button>
            <Button arrow onClick={() => setExported(`${library[report].label} · PDF`)}>
              Export
            </Button>
          </>
        }
      />

      <div data-reveal className="mb-5 flex flex-wrap items-center gap-2.5">
        {(Object.keys(filters) as FilterKey[]).map((k) => (
          <FilterChip key={k} k={k} value={f[k]} onPick={(v) => setF((s) => ({ ...s, [k]: v }))} />
        ))}
        <Segmented className="ml-auto" value={view} onChange={setView} items={[{ label: "Chart" }, { label: "Table" }]} />
      </div>

      <section className="grid grid-cols-1 gap-5 lg:grid-cols-[220px_1fr] wide:grid-cols-[220px_1fr_290px]">
        <Card className="h-fit p-3">
          <div className="px-2 pb-2 pt-1 text-[11px] font-semibold tracking-[0.1em] text-muted uppercase">Report library</div>
          <ul className="space-y-0.5">
            {library.map((l, i) => (
              <li key={l.label}>
                <button
                  onClick={() => setReport(i)}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13.5px] transition-colors",
                    i === report ? "bg-brand/[0.08] font-semibold text-brand" : "hover:bg-subtle",
                  )}
                >
                  <l.icon className="size-4 shrink-0" /> {l.label}
                </button>
              </li>
            ))}
          </ul>
        </Card>

        <div className="min-w-0 space-y-5">
          <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            {stats.map((s) => (
              <Card key={s.label} className="px-4 py-4">
                <div className="text-[12.5px] text-muted">{s.label}</div>
                <div className="mt-1 text-[23px] font-bold tabular">{s.value}</div>
                <div className={cn("text-[12px] font-semibold", s.tone)}>{s.sub}</div>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader icon={BarChart3} title={report === 0 ? "Monthly spend by service" : library[report].label} action={<Legend series={series} />} />
            <div ref={chart}>
              {view === 0 ? (
                <StackedBars labels={months} data={data} series={series} max={max} height={420} />
              ) : (
                <div className="overflow-x-auto rounded-xl border border-line">
                  <table className="w-full min-w-[480px]">
                    <thead className="bg-subtle">
                      <tr>
                        <th className={cn(th, "pl-4")}>Month</th>
                        {series.map((s) => (
                          <th key={s.label} className={cn(th, "text-right")}>{s.label}</th>
                        ))}
                        <th className={cn(th, "pr-4 text-right")}>Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.map((row, i) => (
                        <tr key={months[i]} data-row className="border-t border-line">
                          <td className={cn(td, "pl-4 font-semibold")}>{months[i]}</td>
                          {row.map((v, k) => (
                            <td key={k} className={cn(td, "text-right tabular")}>₹{v < 0.01 ? 0 : v}L</td>
                          ))}
                          <td className={cn(td, "pr-4 text-right font-semibold tabular")}>
                            ₹{row.reduce((a, b) => a + (b < 0.01 ? 0 : b), 0).toFixed(1)}L
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </Card>
        </div>

        <div className="space-y-5 lg:col-span-2 lg:grid lg:grid-cols-2 lg:items-start lg:gap-5 lg:space-y-0 wide:col-span-1 wide:block wide:space-y-5">
          <Card>
            <CardHeader icon={Clock} title="Scheduled reports" action={<button className="text-[14px] font-semibold text-brand">Add →</button>} />
            <ul className="space-y-2.5">
              {scheduled.map((s) => (
                <li key={s.title} className="flex items-center gap-3 rounded-xl bg-subtle px-3.5 py-2.5">
                  <span className="grid size-8 place-items-center rounded-lg bg-brand/10 text-brand">
                    <Mail className="size-4" />
                  </span>
                  <div className="leading-tight">
                    <div className="text-[13.5px] font-semibold">{s.title}</div>
                    <div className="text-[11.5px] text-muted">{s.sub}</div>
                  </div>
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <CardHeader icon={Download} title="Export formats" />
            <div className="flex flex-wrap gap-2">
              {["PDF", "Excel", "CSV", "Tally XML", "API"].map((x) => (
                <button
                  key={x}
                  onClick={() => setExported(`${library[report].label} · ${x}`)}
                  className="h-9 rounded-xl border border-line px-3.5 text-[13px] font-medium transition-colors hover:border-brand/50 hover:text-brand"
                >
                  {x}
                </button>
              ))}
            </div>
            {exported && (
              <div className="mt-3 flex items-center gap-2 rounded-xl bg-ok/10 px-3 py-2 text-[12.5px] font-medium text-ok">
                <Check className="size-4 shrink-0" /> {exported} queued — you&apos;ll get an email when it&apos;s ready
              </div>
            )}
            <p className="mt-3 flex gap-1.5 text-[12px] text-muted">
              <Lock className="mt-0.5 size-3.5 shrink-0" /> Reports respect role access — approvers see only their cost centres.
            </p>
          </Card>
        </div>
      </section>
    </>
  );
}
