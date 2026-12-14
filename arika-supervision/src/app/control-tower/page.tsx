import type { Metadata } from "next";
import { ChartColumn, TriangleAlert, Wallet } from "lucide-react";
import { Page } from "@/components/motion/Page";
import { Bar, Button, Card, CardHeader, LinkAction, PageHeader } from "@/components/ui";
import { Segmented } from "@/components/Segmented";
import { WorkQueues } from "./WorkQueues";
import type { Tone } from "@/lib/tones";
import { cn } from "@/lib/cn";

export const metadata: Metadata = { title: "Control Tower" };

const workload: { dept: string; items: number; tone: Tone }[] = [
  { dept: "Operations", items: 64, tone: "red" },
  { dept: "Sales & CRM", items: 41, tone: "violet" },
  { dept: "Finance", items: 38, tone: "green" },
  { dept: "Supplier", items: 27, tone: "amber" },
  { dept: "IT / Tech", items: 16, tone: "teal" },
];

const escalations = [
  { tone: "red", icon: TriangleAlert, title: "Refund REF-0388 overdue", sub: "Arcadia · Supplier not responding", time: "35m" },
  { tone: "red", icon: TriangleAlert, title: "Reissue AMD-1042 SLA breach", sub: "Nexora · IndiGo schedule change", time: "1h 20m" },
  { tone: "amber", icon: Wallet, title: "Credit limit 92% used", sub: "Zenith Pharma · Finance review", time: "Today" },
] as const;

export default function ControlTowerPage() {
  return (
    <Page>
      <PageHeader
        crumbs={<>Supervision <span>/</span> Control Tower</>}
        title="Control Tower"
        subtitle="Central queues, approvals, SLA breaches and escalations across departments"
        actions={
          <>
            <Segmented items={[{ label: "Today" }, { label: "This Week" }, { label: "Month" }]} />
            <Button variant="outline">Export</Button>
          </>
        }
      />

      <section data-reveal className="hero-blue grid grid-cols-2 gap-y-5 rounded-[22px] px-8 py-6 shadow-[0_24px_48px_-28px_rgba(27,52,148,0.9)] xl:grid-cols-4">
        {[
          { label: "Open queue items", value: "186", chip: "8%" },
          { label: "SLA breaches", value: "12", chip: "3", alert: true },
          { label: "Pending approvals", value: "34", chip: "5%" },
          { label: "Avg. resolution time", value: "3.4h", chip: "12%" },
        ].map((k, i) => (
          <div key={k.label} className={i > 0 ? "xl:border-l xl:border-white/20 xl:pl-7" : ""}>
            <div className="text-[12px] font-medium tracking-[0.1em] text-white/80 uppercase">{k.label}</div>
            <div className="mt-2.5 flex items-center gap-3">
              <span data-num className={k.alert ? "text-[30px] leading-none font-semibold tabular text-[#ff9b9b]" : "text-[30px] leading-none font-semibold tabular"}>
                {k.value}
              </span>
              <span className="rounded-full bg-white/15 px-2 py-0.5 text-[11.5px] font-medium">{k.chip}</span>
            </div>
          </div>
        ))}
      </section>

      <section className="mt-5 grid grid-cols-1 gap-5 wide:grid-cols-[1fr_290px]">
        <WorkQueues />

        <div className="flex flex-col gap-5">
          <Card>
            <CardHeader icon={ChartColumn} title="Department Workload" />
            <ul className="space-y-4">
              {workload.map((w) => (
                <li key={w.dept}>
                  <div className="mb-1.5 flex items-center justify-between text-[13.5px]">
                    <span className="text-muted">{w.dept}</span>
                    <span className="font-semibold">{w.items} items</span>
                  </div>
                  <Bar value={(w.items / 75) * 100} tone={w.tone} />
                </li>
              ))}
            </ul>
          </Card>

          <Card className="flex-1">
            <CardHeader
              icon={TriangleAlert}
              iconClass="text-brand"
              title="Escalations"
              action={<LinkAction>All</LinkAction>}
            />
            <ul className="space-y-2.5">
              {escalations.map((e) => (
                <li
                  key={e.title}
                  className={cn(
                    "flex gap-2.5 rounded-xl px-3.5 py-3",
                    e.tone === "red" ? "bg-brand/[0.07] text-brand" : "bg-warn/10 text-[#d98200]",
                  )}
                >
                  <e.icon className="mt-0.5 size-4 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[13.5px] font-semibold text-ink">{e.title}</span>
                      <span className="text-[11.5px] font-semibold whitespace-nowrap">{e.time}</span>
                    </div>
                    <div className="text-[12px] text-muted">{e.sub}</div>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>
    </Page>
  );
}
