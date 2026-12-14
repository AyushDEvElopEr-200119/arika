import Link from "next/link";
import { BarChart3, CircleDot, CreditCard, Layers, ShieldCheck, Target, TriangleAlert, Wallet } from "lucide-react";
import { Page } from "@/components/motion/Page";
import { Button, Card, CardHeader, LinkAction, Pill } from "@/components/ui";
import { KpiTile, Legend, StackedBars } from "@/components/charts";
import { cn } from "@/lib/cn";
import { PeriodTabs } from "./PeriodTabs";
import { QuickApprovals } from "./QuickApprovals";

const series = [
  { label: "Flights", color: "#e5484d" },
  { label: "Hotels", color: "#f5a524" },
  { label: "Rail & cabs", color: "#cbd5e1" },
];

const budgets = [
  { label: "CC-SALES-04 · Sales West", spent: "₹14.2L", of: "₹16L", pct: 89, color: "bg-warn" },
  { label: "CC-ENG-01 · Engineering", spent: "₹9.8L", of: "₹18L", pct: 54, color: "bg-ok" },
  { label: "CC-LEAD-02 · Leadership", spent: "₹11.6L", of: "₹12L", pct: 97, color: "bg-brand" },
  { label: "CC-OPS-03 · Operations", spent: "₹4.1L", of: "₹8L", pct: 51, color: "bg-ok" },
  { label: "CC-MKT-05 · Marketing", spent: "₹2.9L", of: "₹6L", pct: 48, color: "bg-ok" },
];

const exceptions = [
  { label: "Fare above cap", n: 7 },
  { label: "Booked < 7 days ahead", n: 5 },
  { label: "Non-preferred hotel", n: 3 },
  { label: "Business class", n: 1 },
];

const invoices = [
  { id: "INV-2026-1184", sub: "₹8.4L · Due 18 Dec", status: "Due soon", tone: "amber" as const },
  { id: "INV-2026-1121", sub: "₹6.1L · Paid 2 Dec", status: "Paid", tone: "green" as const },
  { id: "INV-2026-1090", sub: "₹2.3L · Overdue 4d", status: "Overdue", tone: "red" as const },
];

export default function DashboardPage() {
  return (
    <Page>
      <div data-head className="flex flex-wrap items-end justify-between gap-4 pb-5 pt-6">
        <div>
          <div className="flex flex-wrap gap-x-2 text-[12px] font-semibold tracking-[0.08em] uppercase">
            <span className="text-brand">Nexora Technologies</span>
            <span className="text-muted">· 412 travellers · 9 cost centres</span>
          </div>
          <h1 className="mt-1 text-[30px] leading-tight font-bold tracking-[-0.025em]">Travel program overview</h1>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <PeriodTabs />
          <Link href="/travellers">
            <Button arrow>Invite traveller</Button>
          </Link>
        </div>
      </div>

      <section className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <KpiTile icon={Wallet} tone="red" label="Travel spend · Dec" value="₹42.6L" sub="of ₹60L budget" progress={71} />
        <KpiTile icon={ShieldCheck} tone="green" label="Policy compliance" value="92.4%" sub="↑ 3.1 pts" subTone="text-ok font-semibold" progress={92} />
        <KpiTile icon={Layers} tone="amber" label="Pending approvals" value="4" sub="2 due today" subTone="text-[#d98200]" progress={33} />
        <KpiTile icon={CircleDot} tone="violet" label="Savings vs market" value="₹3.8L" sub="negotiated fares" progress={55} />
      </section>

      <section className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-[1.45fr_1fr]">
        <Card>
          <CardHeader icon={BarChart3} title="Spend by category" action={<Legend series={series} />} />
          <StackedBars
            labels={["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]}
            data={[[19, 9, 3], [23, 11, 4], [24, 12, 4], [21, 10, 3], [26, 13, 5], [25, 12, 4]]}
            series={series}
            max={60}
            ticks={["₹60L", "₹45L", "₹30L", "₹15L", "0"]}
            highlight={5}
            height={268}
          />
        </Card>
        <QuickApprovals />
      </section>

      <section className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-[1.2fr_1fr_0.9fr]">
        <Card>
          <CardHeader icon={Target} title="Cost centre budgets" action={<LinkAction href="/cost-centres">Manage</LinkAction>} />
          <ul className="space-y-4">
            {budgets.map((b) => (
              <li key={b.label}>
                <div className="flex justify-between text-[13px]">
                  <span>{b.label}</span>
                  <span>
                    <b className="tabular">{b.spent}</b> <span className="text-faint">/ {b.of}</span>
                  </span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-track">
                  <div data-grow-x className={cn("h-full rounded-full", b.color)} style={{ width: `${b.pct}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <CardHeader icon={TriangleAlert} iconClass="text-brand" title="Policy exceptions · Dec" />
          <ul className="space-y-4">
            {exceptions.map((e) => (
              <li key={e.label} className="flex items-center gap-3 text-[13px]">
                <span className="flex-1">{e.label}</span>
                <span className="h-1.5 w-[92px] overflow-hidden rounded-full bg-track">
                  <span data-grow-x className="block h-full rounded-full bg-brand" style={{ width: `${(e.n / 7) * 70}%` }} />
                </span>
                <span className="w-4 text-right font-semibold tabular">{e.n}</span>
              </li>
            ))}
          </ul>
        </Card>

        <section data-reveal className="rounded-2xl bg-gradient-to-br from-side to-side-2 p-5 text-white">
          <h2 className="flex items-center gap-2.5 text-[17px] font-semibold">
            <CreditCard className="size-5" /> Credit &amp; invoices
          </h2>
          <div className="mt-4 text-[11px] font-semibold tracking-[0.1em] text-white/60 uppercase">Credit used</div>
          <div className="mt-1 flex items-baseline gap-2">
            <span data-num className="text-[30px] font-bold tabular">₹34L</span>
            <span className="text-[12.5px] text-white/65">of ₹50L limit</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/15">
            <div data-grow-x className="h-full w-[68%] rounded-full bg-gradient-to-r from-brand to-warn" />
          </div>
          <ul className="mt-4 space-y-2">
            {invoices.map((i) => (
              <li key={i.id}>
                <Link href="/invoices" className="flex items-center justify-between rounded-xl bg-white/[0.07] px-3 py-2.5 transition-colors hover:bg-white/[0.12]">
                  <div className="leading-tight">
                    <div className="text-[13.5px] font-semibold">{i.id}</div>
                    <div className="text-[11.5px] text-white/60">{i.sub}</div>
                  </div>
                  <Pill tone={i.tone} className="bg-[#fff]">{i.status}</Pill>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </section>
    </Page>
  );
}
