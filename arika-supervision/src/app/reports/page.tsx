import type { Metadata } from "next";
import {
  Briefcase,
  ChartColumn,
  CircleCheck,
  Clock,
  Star,
  TrendingUp,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { Page } from "@/components/motion/Page";
import { Avatar, Bar, Button, Card, CardHeader, IconTile, LinkAction, PageHeader, Pill, td, th } from "@/components/ui";
import { Segmented } from "@/components/Segmented";
import { cn } from "@/lib/cn";
import { fill, type Tone } from "@/lib/tones";

export const metadata: Metadata = { title: "Management reports" };

const kpis: { icon: LucideIcon; tone: Tone; label: string; value: string; note: string; noteClass: string }[] = [
  { icon: TrendingUp, tone: "red", label: "Gross bookings · YTD", value: "₹38.6 Cr", note: "↑ 22% YoY", noteClass: "text-ok font-semibold" },
  { icon: Wallet, tone: "green", label: "Net revenue", value: "₹4.48 Cr", note: "11.6% margin", noteClass: "text-muted" },
  { icon: Briefcase, tone: "violet", label: "Corporates billed", value: "148", note: "+31 new", noteClass: "text-muted" },
  { icon: CircleCheck, tone: "amber", label: "SLA met", value: "96.2%", note: "target 95%", noteClass: "text-ok font-semibold" },
];

const products: { name: string; value: string; pct: number; margin: string; tone: Tone }[] = [
  { name: "Flights", value: "₹1.86 Cr", pct: 82, margin: "6.2%", tone: "red" },
  { name: "Hotels", value: "₹1.12 Cr", pct: 50, margin: "14.8%", tone: "amber" },
  { name: "Holidays & MICE", value: "₹0.74 Cr", pct: 33, margin: "18.4%", tone: "violet" },
  { name: "Visa & forex", value: "₹0.41 Cr", pct: 18, margin: "22.1%", tone: "teal" },
  { name: "Rail, bus & cabs", value: "₹0.35 Cr", pct: 15, margin: "9.7%", tone: "green" },
];

const leaders: { initials: string; name: string; value: string; share: string; tone: Tone }[] = [
  { initials: "PN", name: "Priya N.", value: "₹1.2 Cr", share: "28%", tone: "amber" },
  { initials: "DJ", name: "Dev J.", value: "₹0.96 Cr", share: "24%", tone: "green" },
  { initials: "SR", name: "Sana R.", value: "₹0.81 Cr", share: "21%", tone: "violet" },
  { initials: "AM", name: "Aman M.", value: "₹0.64 Cr", share: "19%", tone: "teal" },
];

const corporates: {
  name: string;
  bookings: string;
  revenue: string;
  margin: string;
  dso: string;
  health: string;
  tone: Tone;
}[] = [
  { name: "Nexora Technologies", bookings: "1,284", revenue: "₹62L", margin: "11.2%", dso: "28d", health: "Healthy", tone: "green" },
  { name: "Zenith Pharma", bookings: "946", revenue: "₹48L", margin: "10.8%", dso: "41d", health: "Credit risk", tone: "red" },
  { name: "Orbit FinServ", bookings: "812", revenue: "₹41L", margin: "12.4%", dso: "26d", health: "Healthy", tone: "green" },
  { name: "Arcadia Retail", bookings: "655", revenue: "₹33L", margin: "9.1%", dso: "36d", health: "Watch", tone: "amber" },
];

const sla: { dept: string; pct: number; tone: Tone }[] = [
  { dept: "Operations", pct: 94, tone: "amber" },
  { dept: "Sales follow-ups", pct: 97, tone: "green" },
  { dept: "Refunds", pct: 89, tone: "red" },
  { dept: "Visa", pct: 98, tone: "green" },
  { dept: "Supplier confirmations", pct: 99, tone: "green" },
];

export default function ReportsPage() {
  return (
    <Page>
      <PageHeader
        crumbs={<>Supervision <span>/</span> Reports</>}
        title="Management reports"
        subtitle="Revenue, margin, sales and SLA across all corporates — refreshed every 15 min"
        actions={
          <>
            <Segmented items={[{ label: "MTD" }, { label: "QTD" }, { label: "YTD" }]} />
            <Button arrow>Export</Button>
          </>
        }
      />

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k) => (
          <Card key={k.label} className="px-5 py-5">
            <div className="flex items-center gap-3">
              <IconTile icon={k.icon} tone={k.tone} />
              <span className="text-[13px] text-muted">{k.label}</span>
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span data-num className="text-[26px] leading-none font-bold tracking-[-0.02em] tabular">
                {k.value}
              </span>
              <span className={cn("text-[12px]", k.noteClass)}>{k.note}</span>
            </div>
          </Card>
        ))}
      </section>

      <section className="mt-5 grid grid-cols-1 gap-5 wide:grid-cols-[1fr_340px]">
        <Card>
          <CardHeader icon={ChartColumn} title="Revenue & margin by product" />
          <ul className="space-y-4">
            {products.map((p) => (
              <li key={p.name} className="grid grid-cols-[110px_1fr_auto] items-center gap-4 sm:grid-cols-[130px_1fr_auto]">
                <span className="text-[13.5px]">{p.name}</span>
                <Bar value={p.pct} tone={p.tone} className="h-2.5" />
                <span className="flex items-center gap-2.5">
                  <span className="w-[68px] text-right text-[13.5px] font-bold tabular">{p.value}</span>
                  <Pill tone="green" className="w-[64px] justify-center">
                    {p.margin}
                  </Pill>
                </span>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <CardHeader icon={Star} title="Sales leaderboard · QTD" />
          <ol className="space-y-1">
            {leaders.map((l, i) => (
              <li
                key={l.name}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-3",
                  i === 0 ? "bg-warn/12" : "border-b border-line last:border-0",
                )}
              >
                <span className="w-4 text-[13px] text-muted">{i + 1}</span>
                <Avatar initials={l.initials} tone={l.tone} />
                <span className="flex-1 text-[14px] font-semibold">{l.name}</span>
                <span className="text-[14px] font-bold tabular">{l.value}</span>
                <span className="w-9 text-right text-[12px] text-muted">{l.share}</span>
              </li>
            ))}
          </ol>
        </Card>
      </section>

      <section className="mt-5 grid grid-cols-1 gap-5 wide:grid-cols-[1fr_340px]">
        <Card className="min-w-0">
          <CardHeader icon={Briefcase} title="Top corporates · YTD" action={<LinkAction>All 148</LinkAction>} />
          <div className="overflow-x-auto rounded-xl border border-line">
            <table className="w-full min-w-[620px]">
              <thead className="bg-subtle">
                <tr>
                  <th className={th}>Corporate</th>
                  <th className={cn(th, "text-right")}>Bookings</th>
                  <th className={cn(th, "text-right")}>Revenue</th>
                  <th className={cn(th, "text-right")}>Margin</th>
                  <th className={cn(th, "text-right")}>DSO</th>
                  <th className={cn(th, "text-right")}>Health</th>
                </tr>
              </thead>
              <tbody>
                {corporates.map((c) => (
                  <tr key={c.name} className="border-t border-line transition-colors hover:bg-subtle">
                    <td className={cn(td, "py-3.5 font-semibold")}>{c.name}</td>
                    <td className={cn(td, "text-right tabular")}>{c.bookings}</td>
                    <td className={cn(td, "text-right tabular")}>{c.revenue}</td>
                    <td className={cn(td, "text-right tabular")}>{c.margin}</td>
                    <td className={cn(td, "text-right tabular")}>{c.dso}</td>
                    <td className={cn(td, "text-right")}>
                      <Pill tone={c.tone}>{c.health}</Pill>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card>
          <CardHeader icon={Clock} title="SLA by department" />
          <ul className="space-y-4">
            {sla.map((s) => (
              <li key={s.dept}>
                <div className="mb-1.5 flex justify-between text-[13px]">
                  <span>{s.dept}</span>
                  <span className="font-bold tabular">{s.pct}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-track">
                  <div data-grow-x className={cn("h-full rounded-full", fill[s.tone])} style={{ width: `${s.pct}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </section>
    </Page>
  );
}
