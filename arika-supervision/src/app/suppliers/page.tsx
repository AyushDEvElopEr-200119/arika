import type { Metadata } from "next";
import {
  Activity,
  Building2,
  CreditCard,
  Database,
  Headphones,
  Layers,
  MessageSquare,
  Plane,
  TrainFront,
  TriangleAlert,
  Truck,
  Umbrella,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Page } from "@/components/motion/Page";
import { Button, Card, CardHeader, IconTile, LinkAction, PageHeader, Pill, StatCard } from "@/components/ui";
import { Segmented } from "@/components/Segmented";
import { cn } from "@/lib/cn";
import type { Tone } from "@/lib/tones";

export const metadata: Metadata = { title: "Integration Health" };

type Adapter = {
  name: string;
  kind: string;
  icon: LucideIcon;
  tone: Tone;
  status: "Operational" | "Degraded" | "Sandbox" | "Pending scope";
  uptime: string;
  latency: string;
};

const adapters: Adapter[] = [
  { name: "Amadeus", kind: "GDS · Air", icon: Plane, tone: "red", status: "Operational", uptime: "99.98%", latency: "380ms" },
  { name: "Riya API", kind: "Air consolidator", icon: Plane, tone: "red", status: "Operational", uptime: "99.90%", latency: "520ms" },
  { name: "IndiGo Direct", kind: "Airline NDC", icon: Plane, tone: "red", status: "Degraded", uptime: "98.70%", latency: "1.8s" },
  { name: "Akasa Direct", kind: "Airline direct", icon: Plane, tone: "amber", status: "Operational", uptime: "99.95%", latency: "340ms" },
  { name: "Zentrum Hub", kind: "Hotels", icon: Building2, tone: "violet", status: "Operational", uptime: "99.93%", latency: "610ms" },
  { name: "Vervotech", kind: "Hotel mapping", icon: Layers, tone: "violet", status: "Operational", uptime: "99.99%", latency: "120ms" },
  { name: "Euro Railway", kind: "Rail · API only", icon: TrainFront, tone: "teal", status: "Sandbox", uptime: "—", latency: "290ms" },
  { name: "ASEGO · Reliance", kind: "Insurance", icon: Umbrella, tone: "green", status: "Operational", uptime: "99.80%", latency: "450ms" },
  { name: "Razorpay", kind: "Payments & refunds", icon: CreditCard, tone: "red", status: "Operational", uptime: "100%", latency: "210ms" },
  { name: "Meta WhatsApp", kind: "Cloud API · Pinnacle", icon: MessageSquare, tone: "green", status: "Operational", uptime: "99.97%", latency: "180ms" },
  { name: "Finbook", kind: "Accounting sync", icon: Database, tone: "amber", status: "Operational", uptime: "99.90%", latency: "700ms" },
  { name: "IVR · Voice", kind: "PBX / SIP — TBC", icon: Headphones, tone: "slate", status: "Pending scope", uptime: "—", latency: "—" },
];

const statusTone: Record<Adapter["status"], Tone> = {
  Operational: "green",
  Degraded: "amber",
  Sandbox: "red",
  "Pending scope": "slate",
};

const exceptions: { title: string; sub: string; action: string; tone: Tone }[] = [
  { title: "Uncertain ticketing outcome", sub: "6E · BK-24602 · held, no duplicate issued", action: "Manual check", tone: "red" },
  { title: "Payment webhook mismatch", sub: "Razorpay · pay_Q8x… · refund pending", action: "Reconcile", tone: "amber" },
  { title: "Hotel confirmation delayed", sub: "Zentrum · BK-24611 · supplier follow-up", action: "Ops queue", tone: "amber" },
  { title: "Visa Portal API · 401", sub: "Credential rotation required by Arika IT", action: "Credentials", tone: "red" },
];

// p95 latency over 24h (ms): flat, IndiGo spike 08:00–11:00, back to normal
const latency = [410, 405, 415, 400, 412, 408, 420, 470, 820, 1250, 760, 455, 420, 398, 410, 404, 395, 402, 410, 400];

function latencyPath(close = false) {
  const w = 300;
  const h = 120;
  const max = 1350;
  const step = w / (latency.length - 1);
  const pts = latency.map((v, i) => [i * step, h - (v / max) * h] as const);
  let d = `M${pts[0][0]} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const cx = (pts[i - 1][0] + pts[i][0]) / 2;
    d += ` C${cx} ${pts[i - 1][1].toFixed(1)} ${cx} ${pts[i][1].toFixed(1)} ${pts[i][0]} ${pts[i][1].toFixed(1)}`;
  }
  return close ? `${d} L${w} ${h} L0 ${h} Z` : d;
}

export default function SuppliersPage() {
  return (
    <Page>
      <PageHeader
        crumbs={<>Supervision <span>/</span> Suppliers &amp; IT Operations</>}
        title="Integration Health"
        subtitle="Provider adapters, uptime, latency and exception queues — secrets never exposed"
        actions={
          <>
            <Segmented
              items={[
                { label: "Integrations", count: 13 },
                { label: "Suppliers", count: 46 },
                { label: "Exceptions", count: 9 },
              ]}
            />
            <Button arrow>Add supplier</Button>
          </>
        }
      />

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Activity} tone="green" value="99.92%" delta="0.04%" label="API uptime · 30 days" sparkTone="green" points={[8, 6, 9, 7, 5, 8, 10, 9, 11, 10, 13]} />
        <StatCard icon={Zap} tone="navy" value="412 ms" delta="8%" label="p95 latency · all providers" sparkTone="red" />
        <StatCard icon={TriangleAlert} tone="red" value="37" delta="12" deltaTone="red" label="API errors · last 24h" sparkTone="red" points={[5, 8, 4, 6, 9, 7, 11, 8, 12, 10, 13]} />
        <StatCard icon={Truck} tone="violet" value="46" delta="3" label="Active suppliers" sparkTone="violet" points={[4, 6, 9, 7, 5, 8, 10, 9, 12, 11, 14]} />
      </section>

      <section className="mt-6 grid grid-cols-1 gap-5 wide:grid-cols-[1fr_320px]">
        <div className="min-w-0">
          <h2 data-reveal className="mb-3 text-[16px] font-semibold">
            Provider adapters{" "}
            <span className="text-[12.5px] font-normal text-muted">
              · sandbox-first, idempotent retries, correlation IDs
            </span>
          </h2>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {adapters.map((a) => {
              const degraded = a.status === "Degraded";
              return (
                <Card
                  key={a.name}
                  className={cn(
                    "p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-16px_rgba(22,19,47,0.35)]",
                    degraded && "border-warn shadow-[0_0_0_1px_var(--color-warn)]",
                  )}
                >
                  <div className="flex items-center gap-3">
                    <IconTile icon={a.icon} tone={a.tone} />
                    <div className="leading-tight">
                      <div className="text-[14px] font-semibold">{a.name}</div>
                      <div className="text-[11.5px] text-muted">{a.kind}</div>
                    </div>
                  </div>
                  <div className="mt-3.5 flex flex-wrap items-center gap-2 text-[12.5px]">
                    <Pill tone={statusTone[a.status]}>{a.status}</Pill>
                    <span className="ml-auto font-bold tabular">{a.uptime}</span>
                    <span className="text-faint">·</span>
                    <span className={cn("tabular", degraded ? "font-semibold text-[#d98200]" : "text-muted")}>
                      {a.latency}
                    </span>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <Card>
            <CardHeader icon={Activity} title="p95 latency · 24h" />
            <svg viewBox="0 0 300 120" className="h-[120px] w-full overflow-visible" preserveAspectRatio="none">
              <defs>
                <linearGradient id="lat" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#f29d0b" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#f29d0b" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[30, 60, 90].map((y) => (
                <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="#ecedf3" strokeDasharray="3 4" />
              ))}
              <path data-fade d={latencyPath(true)} fill="url(#lat)" />
              <path data-draw d={latencyPath()} fill="none" stroke="#f29d0b" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
            <div className="mt-4 flex items-start gap-2 rounded-xl bg-warn/12 px-3.5 py-2.5 text-[12px] font-medium text-[#d98200]">
              <TriangleAlert className="mt-0.5 size-4 shrink-0" />
              IndiGo Direct spike 08:00–11:00 · timeouts auto-retried
            </div>
          </Card>

          <Card className="flex-1">
            <CardHeader
              icon={TriangleAlert}
              iconClass="text-brand"
              title="Exception queue"
              action={<LinkAction>9 open</LinkAction>}
            />
            <ul className="space-y-3">
              {exceptions.map((e) => (
                <li key={e.title} className="rounded-xl border border-line px-3.5 py-3">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[13.5px] font-semibold">{e.title}</span>
                    <button className="shrink-0 transition-transform hover:scale-[1.03]">
                      <Pill tone={e.tone}>{e.action}</Pill>
                    </button>
                  </div>
                  <div className="mt-1 text-[11.5px] text-muted">{e.sub}</div>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>
    </Page>
  );
}
