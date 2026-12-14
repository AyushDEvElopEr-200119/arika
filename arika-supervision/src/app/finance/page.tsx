import type { Metadata } from "next";
import {
  ChartColumn,
  Clock,
  CreditCard,
  Database,
  FileText,
  Layers,
  Info,
  RefreshCw,
  TrendingUp,
  TriangleAlert,
  Truck,
  Wallet,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Page } from "@/components/motion/Page";
import { Button, Card, CardHeader, IconTile, LinkAction, PageHeader, Pill, StatCard, td, th } from "@/components/ui";
import { Segmented } from "@/components/Segmented";
import { cn } from "@/lib/cn";
import type { Tone } from "@/lib/tones";

export const metadata: Metadata = { title: "Finance Overview" };

const months = [
  { m: "Jul", revenue: 92, cost: 82, margin: "11.4%" },
  { m: "Aug", revenue: 106, cost: 93, margin: "11.7%" },
  { m: "Sep", revenue: 97, cost: 86, margin: "11.4%" },
  { m: "Oct", revenue: 128, cost: 112, margin: "12.1%" },
  { m: "Nov", revenue: 136, cost: 121, margin: "11.6%" },
  { m: "Dec", revenue: 150, cost: 132, margin: "12%" },
];

const ageing: { label: string; value: string; pct: number; color: string }[] = [
  { label: "0–30 days", value: "₹82.1L", pct: 56, color: "bg-ok" },
  { label: "31–60 days", value: "₹36.4L", pct: 25, color: "bg-[#ef4b55]" },
  { label: "61–90 days", value: "₹17.6L", pct: 12, color: "bg-warn" },
  { label: "90+ days", value: "₹9.9L", pct: 7, color: "bg-brand" },
];

const recon: {
  supplier: string;
  bookings: string;
  books: string;
  statement: string;
  diff: string;
  status: string;
  tone: Tone;
}[] = [
  { supplier: "Amadeus (GDS)", bookings: "1,284", books: "₹2.41 Cr", statement: "₹2.41 Cr", diff: "₹0", status: "Matched", tone: "green" },
  { supplier: "IndiGo Direct", bookings: "862", books: "₹1.12 Cr", statement: "₹1.13 Cr", diff: "−₹84,200", status: "Variance", tone: "red" },
  { supplier: "Zentrum Hub (Hotels)", bookings: "418", books: "₹64.8L", statement: "₹64.8L", diff: "₹0", status: "Matched", tone: "green" },
  { supplier: "Akasa Direct", bookings: "276", books: "₹31.2L", statement: "₹31.0L", diff: "+₹18,400", status: "In review", tone: "amber" },
  { supplier: "ASEGO Insurance", bookings: "190", books: "₹4.1L", statement: "₹4.1L", diff: "₹0", status: "Matched", tone: "green" },
];

const controls: { icon: LucideIcon; tone: Tone; title: string; sub: string; status: string; statusTone: Tone }[] = [
  { icon: Database, tone: "red", title: "Finbook sync", sub: "214 invoices pushed · 10:30", status: "Healthy", statusTone: "green" },
  { icon: CreditCard, tone: "violet", title: "Razorpay settlements", sub: "₹18.6L settled today · 3 refunds", status: "Live", statusTone: "green" },
  { icon: FileText, tone: "amber", title: "Debit / credit notes", sub: "6 awaiting finance approval", status: "Action", statusTone: "amber" },
  { icon: Info, tone: "green", title: "Markup & commission", sub: "Corporate: 2.5% · B2B: 4% · Hotels: 8%", status: "Rules v4", statusTone: "red" },
];

export default function FinancePage() {
  return (
    <Page>
      <PageHeader
        crumbs={<>Supervision <span>/</span> Finance &amp; Accounts</>}
        title="Finance Overview"
        subtitle="Collections, receivables, dues & reconciliation · Finbook is the system of record"
        actions={
          <>
            <Segmented items={[{ label: "Overview" }, { label: "Wallet & Credit" }, { label: "Reconciliation", count: 6 }]} />
            <Button variant="outline" icon={RefreshCw}>
              Sync Finbook
            </Button>
          </>
        }
      />

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Wallet} tone="navy" value="₹3.2 Cr" delta="16%" label="Collections (MTD)" sparkTone="red" />
        <StatCard icon={Clock} tone="red" value="₹1.46 Cr" delta="9%" deltaTone="red" label="Outstanding receivables" sparkTone="red" points={[5, 8, 6, 4, 7, 9, 8, 11, 9, 12, 13]} />
        <StatCard icon={Truck} tone="amber" value="₹78.4L" delta="4%" label="Supplier / API dues" sparkTone="amber" points={[4, 7, 5, 8, 6, 9, 11, 8, 10, 13, 12]} />
        <StatCard icon={TrendingUp} tone="green" value="11.8%" delta="0.6%" label="Gross margin" sparkTone="green" points={[6, 9, 7, 5, 8, 10, 8, 12, 10, 13, 15]} />
      </section>

      <section className="mt-5 grid grid-cols-1 gap-5 wide:grid-cols-[1fr_340px]">
        <Card>
          <CardHeader
            icon={ChartColumn}
            title="Revenue, cost & margin"
            action={
              <div className="hidden items-center gap-4 text-[12px] text-muted sm:flex">
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-sm bg-brand" /> Revenue
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-sm bg-[#c9d6ff]" /> Supplier cost
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-sm bg-ok" /> Margin %
                </span>
              </div>
            }
          />
          <div className="flex h-[210px] items-end justify-around gap-1 sm:gap-2 pt-6">
            {months.map((b) => (
              <div key={b.m} className="flex flex-col items-center gap-2">
                <div className="flex items-end gap-0.5 sm:gap-1.5">
                  <div className="flex flex-col items-center">
                    <span data-fade className="mb-1.5 text-[11.5px] font-bold text-ok">
                      {b.margin}
                    </span>
                    <span data-grow-y className="block w-3 rounded-t-md bg-brand sm:w-5" style={{ height: b.revenue }} />
                  </div>
                  <span data-grow-y className="block w-3 rounded-t-md bg-[#c9d6ff] sm:w-5" style={{ height: b.cost }} />
                </div>
                <span className="text-[11.5px] text-faint">{b.m}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader icon={Clock} title="Receivables ageing" action={<LinkAction>Debtors</LinkAction>} />
          <div className="flex h-3 gap-1 overflow-hidden rounded-full">
            {ageing.map((a) => (
              <span key={a.label} data-grow-x className={cn("h-full rounded-sm", a.color)} style={{ width: `${a.pct}%` }} />
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3.5">
            {ageing.map((a) => (
              <div key={a.label}>
                <div className="flex items-center gap-1.5 text-[12px] text-muted">
                  <span className={cn("size-2 rounded-full", a.color)} /> {a.label}
                </div>
                <div className="mt-0.5 text-[15px] font-bold tabular">
                  {a.value} · {a.pct}%
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 flex items-start gap-2 rounded-xl bg-brand/[0.07] px-3.5 py-2.5 text-[12.5px] font-medium text-brand">
            <TriangleAlert className="mt-0.5 size-4 shrink-0" />
            Zenith Pharma · ₹9.9L over 90 days · credit 92% used
          </div>
        </Card>
      </section>

      <section className="mt-5 grid grid-cols-1 gap-5 wide:grid-cols-[1fr_340px]">
        <Card className="min-w-0">
          <CardHeader icon={Layers} title="Supplier reconciliation · Nov 2026" action={<LinkAction>Open</LinkAction>} />
          <div className="overflow-x-auto rounded-xl border border-line">
            <table className="w-full min-w-[560px]">
              <thead className="bg-subtle">
                <tr>
                  <th className={th}>Supplier</th>
                  <th className={cn(th, "hidden text-right xl:table-cell")}>Bookings</th>
                  <th className={cn(th, "text-right")}>Our books</th>
                  <th className={cn(th, "text-right")}>Statement</th>
                  <th className={cn(th, "text-right")}>Diff</th>
                  <th className={cn(th, "text-right")}>Status</th>
                </tr>
              </thead>
              <tbody>
                {recon.map((r) => (
                  <tr key={r.supplier} className="border-t border-line transition-colors hover:bg-subtle">
                    <td className={cn(td, "font-semibold")}>{r.supplier}</td>
                    <td className={cn(td, "hidden text-right tabular xl:table-cell")}>{r.bookings}</td>
                    <td className={cn(td, "text-right tabular")}>{r.books}</td>
                    <td className={cn(td, "text-right tabular")}>{r.statement}</td>
                    <td
                      className={cn(
                        td,
                        "text-right font-bold tabular",
                        r.diff === "₹0" ? "text-ok" : "text-brand",
                      )}
                    >
                      {r.diff}
                    </td>
                    <td className={cn(td, "text-right")}>
                      <Pill tone={r.tone}>{r.status}</Pill>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card>
          <CardHeader icon={Zap} title="Integrations & controls" />
          <ul className="space-y-3">
            {controls.map((c) => (
              <li key={c.title} className="flex items-center gap-3 rounded-xl border border-line px-3.5 py-3">
                <IconTile icon={c.icon} tone={c.tone} />
                <div className="min-w-0 flex-1">
                  <div className="text-[13.5px] font-semibold">{c.title}</div>
                  <div className="text-[11.5px] text-muted">{c.sub}</div>
                </div>
                <Pill tone={c.statusTone}>{c.status}</Pill>
              </li>
            ))}
          </ul>
        </Card>
      </section>
    </Page>
  );
}

