import Link from "next/link";
import {
  Building2,
  CalendarDays,
  Car,
  CircleCheck,
  Clock,
  FileText,
  IndianRupee,
  Plane,
  Plus,
  ReceiptText,
  ShieldCheck,
  Star,
  Ticket,
  TrainFront,
  Umbrella,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { Page } from "@/components/motion/Page";
import { Button, Card, CardHeader, IconTile, LinkAction, Pill } from "@/components/ui";
import type { Tone } from "@/lib/tones";

const services: { label: string; sub: string; icon: LucideIcon; tone: Tone; href: string }[] = [
  { label: "Flights", sub: "Domestic & intl", icon: Plane, tone: "navy", href: "/book" },
  { label: "Hotels", sub: "Policy rates", icon: Building2, tone: "navy", href: "/book" },
  { label: "Rail", sub: "IRCTC & Euro", icon: TrainFront, tone: "navy", href: "/book" },
  { label: "Cabs", sub: "Airport & local", icon: Car, tone: "navy", href: "/book" },
  { label: "Visa", sub: "Docs & status", icon: FileText, tone: "navy", href: "/visa" },
  { label: "Insurance", sub: "Travel cover", icon: Umbrella, tone: "navy", href: "/visa" },
];

const requests: { title: string; sub: string; status: string; tone: Tone; note: string }[] = [
  { title: "Dubai · client meeting", sub: "BOM → DXB · 14–17 Dec · ₹74,600", status: "Approved", tone: "green", note: "L1 Rahul S. ✓" },
  { title: "Bengaluru · team offsite", sub: "BOM → BLR · 18–19 Dec · ₹18,240", status: "Pending L1", tone: "amber", note: "Waiting on Rahul S." },
  { title: "Pune · customer visit", sub: "Rail + cab · 22 Dec · ₹4,180", status: "Draft", tone: "slate", note: "Not submitted" },
  { title: "Delhi · sales review", sub: "Flight · 9 Dec · ₹31,900", status: "Out of policy", tone: "red", note: "Reason required" },
  { title: "Chennai · partner summit", sub: "BOM → MAA · 6–7 Jan · ₹16,320", status: "Ticketed", tone: "green", note: "Ticketed · 6E-5211" },
];

const policy: { icon: LucideIcon; label: string; value: string }[] = [
  { icon: Plane, label: "Flight class", value: "Economy" },
  { icon: IndianRupee, label: "Fare cap (domestic)", value: "₹20,000" },
  { icon: Building2, label: "Hotel cap / night", value: "₹9,000" },
  { icon: CalendarDays, label: "Advance purchase", value: "7 days" },
  { icon: Star, label: "Preferred airlines", value: "IndiGo · Akasa" },
  { icon: UserRound, label: "Approver", value: "Rahul Shah (L1)" },
];

const expenses: { icon: LucideIcon; label: string; amount: string }[] = [
  { icon: Car, label: "Cab · Delhi airport", amount: "₹1,240" },
  { icon: ReceiptText, label: "Client dinner", amount: "₹6,800" },
  { icon: Building2, label: "Hotel incidentals", amount: "₹2,940" },
  { icon: TrainFront, label: "Metro & local", amount: "₹1,500" },
];

export default function HomePage() {
  return (
    <Page>
      <div data-head className="flex flex-wrap items-end justify-between gap-4 pb-5 pt-6">
        <div>
          <h1 className="text-[30px] leading-tight font-bold tracking-[-0.025em]">
            Good morning, Priya <span className="inline-block origin-[70%_70%] animate-[wave_1.8s_ease-in-out_1]">👋</span>
          </h1>
          <p className="mt-1 text-[13.5px] text-muted">
            Nexora Technologies · Sales · Cost centre CC-SALES-04 · Policy v3
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/requests">
            <Button variant="outline">Raise request</Button>
          </Link>
          <Link href="/book">
            <Button arrow>Book a trip</Button>
          </Link>
        </div>
      </div>

      {/* next trip */}
      <section
        data-reveal
        className="relative overflow-hidden rounded-[22px] hero-blue px-6 py-6 text-white shadow-[0_24px_48px_-28px_rgba(27,52,148,0.9)]"
      >
        <div className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-brand/20 blur-3xl" />
        <div className="relative flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-warn px-2.5 py-1 text-[11px] font-bold tracking-[0.06em] text-[#3b2300] uppercase">
            <Clock className="size-3.5" strokeWidth={2.6} /> Next trip · in 3 days
          </span>
          <span className="text-[14px] font-medium">Dubai client meeting · Mon 14 Dec</span>
          <Pill tone="green" className="ml-auto bg-[#e7f7ef] text-ok">
            Approved
          </Pill>
        </div>

        <div className="relative mt-6 flex items-center gap-6">
          <div>
            <div className="text-[42px] leading-none font-extrabold tracking-[-0.03em]">BOM</div>
            <div className="mt-2 text-[12.5px] text-white/70">Mumbai · T2 · 06:15</div>
          </div>
          <div className="flex flex-1 flex-col items-center">
            <span className="text-[12px] text-white/80">3h 20m · Non-stop</span>
            <div className="relative my-2 flex w-full items-center">
              <span className="h-px flex-1 bg-white/25" />
              <span
                data-fly
                className="absolute left-1/2 grid size-7 -translate-x-1/2 place-items-center rounded-full bg-brand shadow-[0_0_0_6px_rgba(227,38,46,0.2)]"
              >
                <Plane className="size-3.5" strokeWidth={2.4} />
              </span>
            </div>
            <span className="text-[12px] text-white/80">IndiGo 6E-1407 · Economy</span>
          </div>
          <div className="text-right">
            <div className="text-[42px] leading-none font-extrabold tracking-[-0.03em]">DXB</div>
            <div className="mt-2 text-[12.5px] text-white/70">Dubai · T1 · 08:05</div>
          </div>
        </div>

        <div className="relative mt-6 flex flex-wrap items-end gap-x-8 gap-y-4 border-t border-white/10 pt-5">
          {[
            ["PNR", "K7Q2ZD"],
            ["Seat", "14C"],
            ["Hotel", "JW Marriott · 3N"],
          ].map(([k, v]) => (
            <div key={k}>
              <div className="text-[10.5px] font-semibold tracking-[0.1em] text-white/60 uppercase">{k}</div>
              <div className="mt-1 text-[14.5px] font-semibold">{v}</div>
            </div>
          ))}
          <div className="ml-auto flex gap-3">
            <button className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 text-[14px] font-semibold transition-colors hover:bg-white/15">
              <Ticket className="size-4" /> Web check-in
            </button>
            <Link
              href="/trips"
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#fff] px-4 text-[14px] font-semibold text-night transition-transform active:scale-[0.98]"
            >
              View itinerary →
            </Link>
          </div>
        </div>
      </section>

      {/* services */}
      <Card className="mt-5">
        <CardHeader icon={Plus} title="Book something new" action={<LinkAction href="/book">All services</LinkAction>} />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
          {services.map((s) => (
            <Link
              key={s.label}
              href={s.href}
              className="group flex items-center gap-3 rounded-xl border border-line px-3.5 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-[0_14px_28px_-18px_rgba(22,19,47,0.4)]"
            >
              <IconTile icon={s.icon} tone={s.tone} className="transition-transform group-hover:scale-110" />
              <div className="leading-tight">
                <div className="text-[14px] font-semibold">{s.label}</div>
                <div className="text-[11.5px] text-muted">{s.sub}</div>
              </div>
            </Link>
          ))}
        </div>
      </Card>

      <section className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-[1.3fr_1fr_1fr]">
        <Card>
          <CardHeader icon={CircleCheck} title="My requests" action={<LinkAction href="/requests">View all</LinkAction>} />
          <ul className="space-y-2.5">
            {requests.map((r) => (
              <li key={r.title}>
                <Link
                  href="/requests"
                  className="flex items-start justify-between gap-3 rounded-xl bg-subtle px-3.5 py-2.5 transition-colors hover:bg-track"
                >
                  <div className="min-w-0">
                    <div className="text-[13.5px] font-semibold">{r.title}</div>
                    <div className="text-[11.5px] leading-snug text-muted">{r.sub}</div>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <Pill tone={r.tone}>{r.status}</Pill>
                    <span className="text-[10.5px] text-faint">{r.note}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <CardHeader icon={ShieldCheck} title="Your policy" action={<LinkAction>v3</LinkAction>} />
          <ul className="divide-y divide-line">
            {policy.map((p) => (
              <li key={p.label} className="flex items-center gap-3 py-3 text-[13px]">
                <span className="grid size-7 place-items-center rounded-lg bg-subtle text-muted">
                  <p.icon className="size-3.5" />
                </span>
                <span className="flex-1 text-muted">{p.label}</span>
                <span className="font-semibold">{p.value}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="hero-green border-transparent">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2.5 text-[17px] font-semibold"><ReceiptText className="size-5" /> Expenses</h2>
            <Link href="/expenses" className="rounded-full bg-white px-4 py-1.5 text-[13px] font-medium text-heading hover:bg-white/90">Submit</Link>
          </div>
          <div className="border-b border-white/20 pb-4">
            <div className="text-[11px] font-medium tracking-[0.1em] text-white/75 uppercase">To submit</div>
            <div data-num className="mt-1 text-[28px] leading-none font-bold tracking-[-0.02em] tabular">
              ₹12,480
            </div>
            <div className="mt-1.5 text-[12px] text-white/75">4 receipts from Delhi trip · due 20 Dec</div>
          </div>
          <ul className="mt-3 space-y-3">
            {expenses.map((e) => (
              <li key={e.label} className="flex items-center gap-2.5 text-[13px]">
                <e.icon className="size-4 text-white/60" />
                <span className="flex-1">{e.label}</span>
                <span className="font-semibold tabular">{e.amount}</span>
              </li>
            ))}
          </ul>
        </Card>
      </section>
    </Page>
  );
}

