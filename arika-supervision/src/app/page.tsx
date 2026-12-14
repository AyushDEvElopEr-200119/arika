import Link from "next/link";
import {
  Activity,
  ChartColumn,
  IndianRupee,
  RefreshCw,
  Server,
  Ticket,
  TrendingUp,
  TriangleAlert,
  Truck,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { Page } from "@/components/motion/Page";
import { Avatar, Button, Card, CardHeader, IconTile, LinkAction, Pill } from "@/components/ui";
import type { Tone } from "@/lib/tones";

const hero = [
  { label: "Bookings today", value: "386", sub: "↑ 12% vs avg", subClass: "text-[#3ddc84]" },
  { label: "Revenue · MTD", value: "₹4.82 Cr", sub: "84% of target", subClass: "text-[#ff9f2e]" },
  { label: "Gross margin", value: "11.6%", sub: "↑ 0.8 pts", subClass: "text-[#3ddc84]" },
  { label: "Open queue", value: "186", sub: "12 SLA breaches", subClass: "text-[#ff4d55]" },
  { label: "Active corporates", value: "148", sub: "6 onboarding", subClass: "text-white/70" },
];

const departments: {
  title: string;
  href: string;
  icon: LucideIcon;
  tone: Tone;
  value: string;
  sub: string;
  status: string;
  statusTone: Tone;
  note: string;
}[] = [
  { title: "Sales & CRM", href: "/sales", icon: TrendingUp, tone: "violet", value: "₹1.2 Cr", sub: "pipeline won · Dec", status: "On track", statusTone: "green", note: "24.8% conv." },
  { title: "Operations", href: "/operations", icon: RefreshCw, tone: "red", value: "64", sub: "open items", status: "Watch", statusTone: "amber", note: "5 breaches" },
  { title: "Finance", href: "/finance", icon: Wallet, tone: "green", value: "₹38.7L", sub: "receivables 90+", status: "Action", statusTone: "red", note: "3 accts > ₹10L" },
  { title: "Suppliers", href: "/suppliers", icon: Truck, tone: "amber", value: "99.2%", sub: "confirmations", status: "On track", statusTone: "green", note: "2 delayed" },
  { title: "IT & APIs", href: "/suppliers", icon: Server, tone: "teal", value: "99.92%", sub: "API uptime", status: "Degraded", statusTone: "amber", note: "IndiGo latency" },
];

const weekly = [
  { w: "W1", actual: 90, target: 102 },
  { w: "W2", actual: 107, target: 104 },
  { w: "W3", actual: 84, target: 107 },
  { w: "W4", actual: 117, target: 110 },
  { w: "W5", actual: 100, target: 113 },
  { w: "W6", actual: 128, target: 116 },
  { w: "W7", actual: 112, target: 119 },
  { w: "W8", actual: 133, target: 122 },
  { w: "W9", actual: 103, target: 125 },
  { w: "W10", actual: 122, target: 128 },
];

const activity: { icon: LucideIcon; tone: Tone; title: string; sub: string; time: string }[] = [
  { icon: Ticket, tone: "green", title: "BK-24622 ticketed · Nexora", sub: "IndiGo 6E-1407 · Priya N.", time: "1m" },
  { icon: RefreshCw, tone: "red", title: "AMD-1042 reissue raised", sub: "Ops · Karan M.", time: "4m" },
  { icon: IndianRupee, tone: "violet", title: "₹6.1L received · INV-1121", sub: "Razorpay · Nexora", time: "12m" },
  { icon: TriangleAlert, tone: "red", title: "SLA breach · REF-0388", sub: "Refund · Arcadia Retail", time: "18m" },
  { icon: Users, tone: "amber", title: "Bluepeak Logistics onboarded", sub: "Sales · Priya N.", time: "32m" },
];

const attention: {
  initials: string;
  tone: Tone;
  name: string;
  signal: string;
  exposure: string;
  action: string;
  actionTone: Tone;
}[] = [
  { initials: "ZP", tone: "red", name: "Zenith Pharma", signal: "Credit 92% used · 2 SLA breaches", exposure: "₹16.2L", action: "Credit hold?", actionTone: "red" },
  { initials: "AR", tone: "amber", name: "Arcadia Retail", signal: "Refund queue ageing · 2 breaches", exposure: "₹12.1L", action: "Reassign", actionTone: "amber" },
  { initials: "BL", tone: "violet", name: "Bluepeak Logistics", signal: "Onboarding · policy not published", exposure: "—", action: "Onboard", actionTone: "red" },
  { initials: "OF", tone: "green", name: "Orbit FinServ", signal: "Annual contract renewal due 15 Jan", exposure: "₹10.4L", action: "Renew", actionTone: "green" },
];

export default function OverviewPage() {
  return (
    <Page>
      <div data-head className="flex flex-wrap items-end justify-between gap-4 pb-5 pt-6">
        <div>
          <div className="flex items-center gap-2 text-[12px] font-semibold tracking-[0.06em] text-ok uppercase">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-ok opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-ok" />
            </span>
            Live · Fri 11 Dec 2026 · 18:42 IST
          </div>
          <h1 className="mt-1 text-[30px] leading-tight font-bold tracking-[-0.025em]">
            Arika command overview
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">Daily briefing</Button>
          <Link href="/control-tower">
            <Button variant="dark" arrow>
              Open Control Tower
            </Button>
          </Link>
        </div>
      </div>

      {/* hero metrics band */}
      <section
        data-reveal
        className="relative overflow-hidden rounded-[22px] hero-blue px-6 py-6 text-white shadow-[0_24px_48px_-28px_rgba(27,52,148,0.9)]"
      >
        <div className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-brand/20 blur-3xl" />
        <div className="relative grid grid-cols-2 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
          {hero.map((h, i) => (
            <div key={h.label} className={i > 0 ? "lg:border-l lg:border-white/10 lg:pl-5" : ""}>
              <div className="text-[11px] font-semibold tracking-[0.1em] text-white/75 uppercase">
                {h.label}
              </div>
              <div data-num className="mt-2 text-[28px] leading-none font-bold tracking-[-0.02em] tabular">
                {h.value}
              </div>
              <div className={`mt-3 text-[12px] font-medium ${h.subClass}`}>{h.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* department cards */}
      <section className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 wide:grid-cols-5">
        {departments.map((d) => (
          <Link key={d.title} href={d.href} className="group">
            <Card className="h-full p-4 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_18px_36px_-20px_rgba(22,19,47,0.35)]">
              <div className="flex items-center gap-2.5">
                <IconTile icon={d.icon} tone={d.tone} className="size-8 rounded-lg" />
                <span className="text-[14.5px] font-semibold">{d.title}</span>
              </div>
              <div data-num className="mt-4 text-[22px] leading-none font-bold tracking-[-0.02em] tabular">
                {d.value}
              </div>
              <div className="mt-1 text-[12px] text-muted">{d.sub}</div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                <Pill tone={d.statusTone}>{d.status}</Pill>
                <span className="text-[11px] text-faint">{d.note}</span>
              </div>
            </Card>
          </Link>
        ))}
      </section>

      <section className="mt-5 grid grid-cols-1 gap-5 wide:grid-cols-[1fr_360px]">
        <div className="flex min-w-0 flex-col gap-5">
          <Card>
            <CardHeader
              icon={ChartColumn}
              title="Revenue vs target · weekly"
              action={
                <div className="flex items-center gap-4 text-[12px] text-muted">
                  <span className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-brand" /> Actual
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-track" /> Target
                  </span>
                </div>
              }
            />
            <div className="flex h-[170px] items-end justify-between gap-1 px-1 pt-4 sm:gap-2">
              {weekly.map((b) => (
                <div key={b.w} className="group flex flex-1 flex-col items-center gap-2">
                  <div className="relative flex h-[140px] items-end gap-0.5 sm:gap-1.5">
                    <span
                      data-grow-y
                      className={`w-2 rounded-t-[5px] sm:w-3.5 ${b.actual >= b.target ? "bg-brand" : "bg-[#6f8bf0]"}`}
                      style={{ height: b.actual }}
                    />
                    <span
                      data-grow-y
                      className="w-2 rounded-t-[5px] bg-track sm:w-3.5"
                      style={{ height: b.target }}
                    />
                  </div>
                  <span className="text-[11px] text-faint">{b.w}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <CardHeader
              icon={TriangleAlert}
              iconClass="text-brand"
              title="Corporates needing attention"
              action={<LinkAction>All</LinkAction>}
            />
            <ul className="space-y-2.5">
              {attention.map((c) => (
                <li
                  key={c.name}
                  className="flex items-center gap-3 rounded-xl bg-subtle px-3.5 py-2.5 transition-colors hover:bg-track"
                >
                  <Avatar initials={c.initials} tone={c.tone} />
                  <div className="min-w-0 flex-1">
                    <div className="text-[14px] font-semibold">{c.name}</div>
                    <div className="text-[12px] leading-snug text-muted">{c.signal}</div>
                  </div>
                  <span className="text-[14px] font-semibold tabular">{c.exposure}</span>
                  <button className="transition-transform hover:scale-[1.03]">
                    <Pill tone={c.actionTone}>{c.action}</Pill>
                  </button>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <Card className="lg:h-full">
          <CardHeader
            icon={Activity}
            title="Live activity"
            action={<LinkAction>Audit log</LinkAction>}
          />
          <ul className="space-y-4">
            {activity.map((a) => (
              <li key={a.title} className="flex items-start gap-3">
                <IconTile icon={a.icon} tone={a.tone} className="size-8 rounded-lg" />
                <div className="min-w-0 flex-1">
                  <div className="text-[13.5px] font-semibold">{a.title}</div>
                  <div className="text-[12px] text-muted">{a.sub}</div>
                </div>
                <span className="pt-1 text-[11.5px] text-faint">{a.time}</span>
              </li>
            ))}
          </ul>
        </Card>
      </section>
    </Page>
  );
}
