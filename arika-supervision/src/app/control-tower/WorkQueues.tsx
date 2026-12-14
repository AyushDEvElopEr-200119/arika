"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Clock, Columns3, Layers, TriangleAlert } from "lucide-react";
import { Avatar, Card, CardHeader, Pill, td, th } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { Tone } from "@/lib/tones";

type Dept = "Operations" | "Finance" | "Sales & CRM" | "Supplier" | "IT";

type Row = {
  id: string;
  kind: string;
  account: string;
  owner: string;
  initials: string;
  ownerTone: Tone;
  priority: "High" | "Medium" | "Low";
  sla: string;
  breached?: boolean;
  status: string;
  statusTone: Tone;
  dept: Dept;
};

const rows: Row[] = [
  { id: "AMD-1042", kind: "Reissue · Flight", account: "Nexora Technologies", owner: "Karan M.", initials: "KM", ownerTone: "red", priority: "High", sla: "-1h 20m", breached: true, status: "Supplier wait", statusTone: "amber", dept: "Operations" },
  { id: "BK-24611", kind: "Hotel voucher", account: "Zenith Pharma", owner: "Sana R.", initials: "SR", ownerTone: "violet", priority: "Medium", sla: "2h 05m", status: "In progress", statusTone: "red", dept: "Operations" },
  { id: "REF-0388", kind: "Refund · Partial", account: "Arcadia Retail", owner: "Dev J.", initials: "DJ", ownerTone: "green", priority: "High", sla: "-35m", breached: true, status: "Escalated", statusTone: "red", dept: "Finance" },
  { id: "ACT-0092", kind: "Corporate activation", account: "Bluepeak Logistics", owner: "Priya N.", initials: "PN", ownerTone: "amber", priority: "Medium", sla: "6h", status: "Approval", statusTone: "violet", dept: "Sales & CRM" },
  { id: "LD-7731", kind: "Lead follow-up", account: "Orbit FinServ", owner: "Aman T.", initials: "AT", ownerTone: "teal", priority: "Low", sla: "1d", status: "Open", statusTone: "slate", dept: "Sales & CRM" },
  { id: "GRP-0145", kind: "MICE · 120 pax", account: "Nexora Technologies", owner: "Karan M.", initials: "KM", ownerTone: "red", priority: "High", sla: "4h 10m", status: "Quote sent", statusTone: "red", dept: "Sales & CRM" },
  { id: "INV-5520", kind: "Supplier dues", account: "Zentrum Hub", owner: "Rhea V.", initials: "RV", ownerTone: "violet", priority: "Medium", sla: "1d 2h", status: "Reconcile", statusTone: "amber", dept: "Finance" },
  { id: "VISA-301", kind: "Visa case · UAE", account: "Zenith Pharma", owner: "Sana R.", initials: "SR", ownerTone: "violet", priority: "Low", sla: "2d", status: "Docs pending", statusTone: "slate", dept: "Operations" },
  { id: "BK-24599", kind: "Ticket · Akasa", account: "Arcadia Retail", owner: "Dev J.", initials: "DJ", ownerTone: "green", priority: "Low", sla: "—", status: "Confirmed", statusTone: "green", dept: "Supplier" },
];

const filters: { label: string; count: number; dept?: Dept }[] = [
  { label: "All", count: 186 },
  { label: "Operations", count: 64, dept: "Operations" },
  { label: "Finance", count: 38, dept: "Finance" },
  { label: "Sales & CRM", count: 41, dept: "Sales & CRM" },
  { label: "Supplier", count: 27, dept: "Supplier" },
  { label: "IT", count: 16, dept: "IT" },
];

const priorityTone: Record<Row["priority"], Tone> = { High: "red", Medium: "amber", Low: "slate" };

export function WorkQueues() {
  const [filter, setFilter] = useState(0);
  const [breachedOnly, setBreachedOnly] = useState(false);
  const body = useRef<HTMLTableSectionElement>(null);

  const visible = useMemo(() => {
    const dept = filters[filter].dept;
    return rows.filter((r) => (!dept || r.dept === dept) && (!breachedOnly || r.breached));
  }, [filter, breachedOnly]);

  // re-animate rows whenever the filter changes
  useGSAP(
    () => {
      gsap.from("tr", { y: 10, autoAlpha: 0, duration: 0.4, stagger: 0.035, ease: "power2.out" });
    },
    { scope: body, dependencies: [filter, breachedOnly], revertOnUpdate: true },
  );

  return (
    <Card className="min-w-0">
      <CardHeader
        icon={Layers}
        title="Work Queues"
        action={
          <button className="inline-flex h-9 items-center gap-2 rounded-lg border border-line px-3 text-[13px] font-medium transition-colors hover:border-ink/25">
            <Columns3 className="size-4" /> Columns
          </button>
        }
      />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        {filters.map((f, i) => (
          <button
            key={f.label}
            onClick={() => setFilter(i)}
            className={cn(
              "inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-[13px] font-medium transition-colors",
              i === filter
                ? "border-brand bg-brand/[0.06] text-brand"
                : "border-line text-ink hover:border-ink/25",
            )}
          >
            {f.label}
            <span className={cn("text-[11.5px]", i === filter ? "text-brand" : "text-faint")}>
              {f.count}
            </span>
          </button>
        ))}
        <button
          onClick={() => setBreachedOnly((v) => !v)}
          aria-pressed={breachedOnly}
          className={cn(
            "ml-auto inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium transition-colors",
            breachedOnly ? "bg-danger text-white" : "bg-danger/10 text-danger hover:bg-danger/15",
          )}
        >
          <TriangleAlert className="size-3.5" /> Breached only
        </button>
      </div>

      <div className="overflow-x-auto" data-lenis-prevent-wheel>
        <table className="w-full min-w-[560px] border-separate border-spacing-0">
          <thead>
            <tr className="bg-subtle">
              <th className={cn(th, "rounded-l-xl")}>Item</th>
              <th className={cn(th, "hidden xl:table-cell")}>Account</th>
              <th className={th}>Owner</th>
              <th className={th}>Priority</th>
              <th className={th}>SLA</th>
              <th className={cn(th, "rounded-r-xl")}>Status</th>
            </tr>
          </thead>
          <tbody ref={body}>
            {visible.map((r) => (
              <tr key={r.id} className="transition-colors hover:bg-subtle">
                <td className={cn(td, "border-b border-line")}>
                  <div className="font-semibold">{r.id}</div>
                  <div className="text-[11.5px] text-muted">{r.kind}</div>
                </td>
                <td className={cn(td, "border-b border-line whitespace-normal hidden xl:table-cell")}>{r.account}</td>
                <td className={cn(td, "border-b border-line")}>
                  <span className="flex items-center gap-2">
                    <Avatar initials={r.initials} tone={r.ownerTone} className="size-6 text-[9.5px]" />
                    {r.owner}
                  </span>
                </td>
                <td className={cn(td, "border-b border-line")}>
                  <Pill tone={priorityTone[r.priority]}>{r.priority}</Pill>
                </td>
                <td className={cn(td, "border-b border-line tabular", r.breached && "font-semibold text-danger")}>
                  <span className="flex items-center gap-1.5">
                    <Clock className={cn("size-4", r.breached ? "text-danger" : "text-faint")} />
                    {r.sla}
                  </span>
                </td>
                <td className={cn(td, "border-b border-line")}>
                  <Pill tone={r.statusTone}>{r.status}</Pill>
                </td>
              </tr>
            ))}
            {visible.length === 0 && (
              <tr>
                <td colSpan={6} className="py-10 text-center text-[13.5px] text-muted">
                  No items match this filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
