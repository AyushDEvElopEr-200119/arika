import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  CircleCheck,
  Clock,
  CreditCard,
  FileText,
  Headphones,
  Info,
  Lock,
  Mail,
  MessageSquare,
  RefreshCw,
  ShieldCheck,
  TriangleAlert,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { Page } from "@/components/motion/Page";
import { Button, Card, CardHeader, Pill } from "@/components/ui";
import { cn } from "@/lib/cn";
import { CopyLink } from "./CopyLink";

export const metadata: Metadata = { title: "Amendment AMD-1042" };

const meta = [
  ["Booking ID", "BK-24311"],
  ["PNR", "6E-Q7KX2"],
  ["Account", "Nexora Technologies"],
  ["Owner", "Karan M."],
];

const steps = [
  { label: "Requested", sub: "12 Dec · 09:40", state: "done" },
  { label: "Approved", sub: "12 Dec · 10:05", state: "done" },
  { label: "Supplier quote", sub: "IndiGo Direct API", state: "done" },
  { label: "Payment", sub: "Razorpay link sent", state: "current" },
  { label: "Reissued", sub: "Ticket re-issue", state: "todo" },
  { label: "Notified", sub: "WhatsApp + Email", state: "todo" },
] as const;

const charges = [
  ["Fare difference (2 pax)", "₹4,800"],
  ["Airline change penalty (2 × ₹3,000)", "₹6,000"],
  ["Arika service charge", "₹500"],
  ["GST on service charge (18%)", "₹90"],
];

const comms: { icon: LucideIcon; title: string; status: string; tone: string }[] = [
  { icon: MessageSquare, title: "WhatsApp · amendment_quote_v2", status: "Delivered · read 10:22", tone: "text-ok" },
  { icon: Mail, title: "Email · Quote + payment link", status: "Delivered 10:21", tone: "text-ok" },
  { icon: Headphones, title: "Call-back requested", status: "Due today 15:00", tone: "text-[#d98200]" },
];

const audit = [
  { dot: "bg-brand", title: "Amendment created on BK-24311", sub: "Rahul S. · CSBT · 09:40" },
  { dot: "bg-ok", title: "L1 approved · client meeting moved", sub: "Priya N. · 10:05" },
  { dot: "bg-violet", title: "Supplier quote received via API", sub: "IndiGo Direct · corr-id 7f3a…" },
  { dot: "bg-warn", title: "Payment link generated & sent", sub: "Karan M. · 10:21" },
];

function Flight({
  label,
  flight,
  date,
  time,
  note,
  requested,
}: {
  label: string;
  flight: string;
  date: string;
  time: string;
  note: string;
  requested?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex-1 rounded-xl px-4 py-3.5",
        requested ? "border border-brand/60 bg-brand/[0.06]" : "bg-subtle",
      )}
    >
      <div className="flex items-center justify-between">
        <span
          className={cn(
            "text-[11.5px] font-semibold tracking-[0.1em] uppercase",
            requested ? "text-brand" : "text-muted",
          )}
        >
          {label}
        </span>
        {requested && (
          <span className="flex items-center gap-1.5 text-[12px] font-medium text-brand">
            <span className="size-1.5 rounded-full bg-brand" /> Fare rechecked
          </span>
        )}
      </div>
      <div className="mt-2 text-[15.5px] font-bold">{flight}</div>
      <div className="mt-1.5 space-y-1 text-[13px] text-ink/80">
        <div className="flex items-center gap-2">
          <CalendarDays className="size-3.5 text-muted" /> {date}
        </div>
        <div className="flex items-center gap-2">
          <Clock className="size-3.5 text-muted" /> {time}
        </div>
      </div>
      <div className="mt-2 text-[11.5px] text-muted">{note}</div>
    </div>
  );
}

export default function AmendmentPage() {
  return (
    <Page>
      <div data-head className="flex flex-wrap items-end justify-between gap-4 pb-5 pt-6">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.08em] text-brand uppercase">
            <Link href="/control-tower" aria-label="Back" className="mr-1 hover:-translate-x-0.5 transition-transform">
              <ArrowLeft className="size-4" />
            </Link>
            Operations <span>/</span> Post-sale <span>/</span> Amendments
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-3">
            <h1 className="text-[30px] leading-tight font-bold tracking-[-0.025em]">Amendment AMD-1042</h1>
            <Pill tone="amber">Awaiting payment</Pill>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {meta.map(([k, v]) => (
              <span key={k} className="rounded-lg border border-line bg-surface px-2.5 py-1 text-[12.5px]">
                <span className="text-muted">{k}</span> <span className="font-semibold">{v}</span>
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" icon={TriangleAlert}>
            Escalate
          </Button>
          <Button arrow>Resend payment link</Button>
        </div>
      </div>

      {/* progress stepper */}
      <Card className="px-6 py-5">
        <ol className="grid grid-cols-3 gap-y-5 md:grid-cols-6">
          {steps.map((s, i) => {
            const done = s.state === "done";
            const current = s.state === "current";
            const nextDone = i < steps.length - 1 && steps[i + 1].state !== "todo";
            return (
              <li key={s.label} className="relative flex flex-col items-center text-center">
                {i < steps.length - 1 && (
                  <span className="absolute left-1/2 top-3 hidden h-0.5 w-full bg-line md:block">
                    {nextDone && <span data-grow-x className="block h-full w-full bg-ok" />}
                  </span>
                )}
                <span
                  className={cn(
                    "relative z-10 grid size-6 place-items-center rounded-full text-[11px] font-bold",
                    done && "bg-ok text-white",
                    current && "bg-brand text-white ring-4 ring-brand/15",
                    !done && !current && "border border-line bg-surface text-muted",
                  )}
                >
                  {done ? <Check className="size-3.5" strokeWidth={3} /> : i + 1}
                </span>
                <span className={cn("mt-2.5 text-[13.5px] font-semibold", !done && !current && "text-faint")}>
                  {s.label}
                </span>
                <span className="text-[11.5px] text-muted">{s.sub}</span>
              </li>
            );
          })}
        </ol>
      </Card>

      <section className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-[1fr_340px]">
        <div className="flex min-w-0 flex-col gap-5">
          <Card>
            <CardHeader icon={RefreshCw} title="Change request · Reissue (date change)" />
            <div className="flex flex-col items-stretch gap-3 md:flex-row md:items-center">
              <Flight
                label="Original"
                flight="IndiGo 6E-1407 · BOM → DXB"
                date="Mon, 14 Dec 2026"
                time="06:15 → 08:05 · Non-stop"
                note="2 pax · Tkt 312-4471023/24"
              />
              <span className="grid size-8 shrink-0 place-items-center self-center rounded-full border border-line text-brand">
                <ArrowRight className="size-4 max-md:rotate-90" />
              </span>
              <Flight
                requested
                label="Requested"
                flight="IndiGo 6E-1409 · BOM → DXB"
                date="Wed, 16 Dec 2026"
                time="07:05 → 08:55 · Non-stop"
                note="Same travellers · same Booking ID"
              />
            </div>
            <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-ok/10 px-4 py-3 text-[13px] text-ok">
              <CircleCheck className="mt-0.5 size-4 shrink-0" />
              Provider capability: IndiGo Direct supports automated reissue for this fare family — no manual
              fallback needed.
            </div>
          </Card>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Card>
              <CardHeader icon={FileText} title="Charges against BK-24311" />
              <ul className="space-y-3 text-[13.5px]">
                {charges.map(([k, v]) => (
                  <li key={k} className="flex justify-between gap-3">
                    <span className="text-muted">{k}</span>
                    <span className="font-semibold tabular">{v}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
                <span className="text-[14px] font-medium">Total payable</span>
                <span data-num className="text-[20px] font-bold text-brand tabular">
                  ₹11,390
                </span>
              </div>
              <div className="mt-4 flex items-start gap-2 rounded-xl bg-subtle px-3.5 py-2.5 text-[12px] text-muted">
                <Info className="mt-0.5 size-3.5 shrink-0" />
                Service charge posted to the same Booking ID with Amendment ID traceability.
              </div>
            </Card>

            <Card>
              <CardHeader icon={MessageSquare} title="Communication" />
              <ul className="space-y-3">
                {comms.map((c) => (
                  <li key={c.title} className="flex gap-3 rounded-xl border border-line px-3.5 py-3">
                    <c.icon className={cn("mt-0.5 size-4 shrink-0", c.tone)} />
                    <div>
                      <div className="text-[13.5px] font-medium">{c.title}</div>
                      <div className={cn("text-[12px]", c.tone)}>{c.status}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <div
            data-reveal
            className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#2a2654] to-[#3b3470] p-5 text-white shadow-[0_24px_48px_-28px_rgba(42,38,84,0.9)]"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-brand/25 blur-3xl" />
            <div className="relative flex items-start gap-3">
              <span className="grid size-9 place-items-center rounded-lg bg-white/10">
                <CreditCard className="size-[18px]" />
              </span>
              <div className="flex-1 leading-tight">
                <div className="text-[15px] font-semibold">Payment link</div>
                <div className="text-[12px] text-white/65">Razorpay · PL-88412</div>
              </div>
              <Pill tone="amber" className="bg-warn/20 text-[#ffb547]">
                Pending
              </Pill>
            </div>
            <div data-num className="relative mt-4 text-[30px] font-bold tracking-[-0.02em] tabular">
              ₹11,390
            </div>
            <div className="relative mt-3">
              <CopyLink url="rzp.io/l/arika-amd1042" />
            </div>
            <dl className="relative mt-4 space-y-2.5 text-[13px]">
              {[
                ["Methods", "Wallet · Card · UPI"],
                ["Expires", "13 Dec, 23:59"],
                ["Corporate wallet", "₹2.4L available"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between">
                  <dt className="text-white/65">{k}</dt>
                  <dd className="font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
            <button className="relative mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-[#fff] text-[14px] font-semibold text-night transition-transform active:scale-[0.98]">
              <Wallet className="size-4" /> Debit corporate wallet
            </button>
            <p className="relative mt-3 flex items-start gap-2 text-[11.5px] text-white/60">
              <Lock className="mt-0.5 size-3.5 shrink-0" />
              Wallet debit and reissue require operator confirmation.
            </p>
          </div>

          <Card className="flex-1">
            <CardHeader icon={ShieldCheck} title="Audit trail" />
            <ol className="space-y-4">
              {audit.map((a) => (
                <li key={a.title} className="flex gap-3">
                  <span className={cn("mt-1.5 size-2 shrink-0 rounded-full", a.dot)} />
                  <div>
                    <div className="text-[13.5px] font-medium">{a.title}</div>
                    <div className="text-[11.5px] text-muted">{a.sub}</div>
                  </div>
                </li>
              ))}
            </ol>
          </Card>
        </div>
      </section>
    </Page>
  );
}
