import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  Globe,
  IndianRupee,
  Layers,
  MoreVertical,
  Palmtree,
  Plane,
  RefreshCw,
  ShieldCheck,
  CircleCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Page } from "@/components/motion/Page";
import { Card, CardHeader, IconTile, LinkAction, Pill } from "@/components/ui";
import { BookingStat } from "./BookingStat";
import { HeroBanner } from "./HeroBanner";
import { CityArt } from "@/components/travel";
import { Donut } from "@/components/charts";
import type { Tone } from "@/lib/tones";
import { Performance } from "./Performance";

export const metadata: Metadata = { title: "Bookings" };

const actions: { label: string; icon: LucideIcon; tone: Tone; href: string }[] = [
  { label: "Book Flight", icon: Plane, tone: "red", href: "#" },
  { label: "Book Hotel", icon: Building2, tone: "violet", href: "#" },
  { label: "Book Holiday", icon: Palmtree, tone: "green", href: "#" },
  { label: "Travellers", icon: Users, tone: "amber", href: "/travellers" },
  { label: "View Policies", icon: ShieldCheck, tone: "teal", href: "/policy" },
  { label: "Approvals", icon: Layers, tone: "red", href: "/approvals" },
];

const trips = [
  { city: "dubai" as const, title: "Dubai Business Trip", dates: "12 Dec – 16 Dec 2026", who: "2 Travellers · Policy compliant", status: "Confirmed", tone: "green" as Tone },
  { city: "singapore" as const, title: "Singapore Conference", dates: "18 Dec – 22 Dec 2026", who: "1 Traveller · Hotel + Flight", status: "Confirmed", tone: "green" as Tone },
  { city: "bangkok" as const, title: "Bangkok Family Trip", dates: "20 Dec – 24 Dec 2026", who: "4 Travellers · Awaiting approval", status: "Pending", tone: "amber" as Tone },
];

const regions = [
  { label: "Asia", pct: 52, color: "#e3262e" },
  { label: "Europe", pct: 28, color: "#12a150" },
  { label: "Middle East", pct: 12, color: "#f29d0b" },
  { label: "Others", pct: 8, color: "#cbd5e1" },
];

const activity: { icon: LucideIcon; tone: Tone; text: string; time: string }[] = [
  { icon: Plane, tone: "red", text: "Booking confirmed — Dubai Trip (BK-24580)", time: "2m ago" },
  { icon: ShieldCheck, tone: "violet", text: "Travel policy v3 updated by Admin", time: "5m ago" },
  { icon: RefreshCw, tone: "amber", text: "Amendment AMD-1042 raised on BK-24311", time: "18m ago" },
];

export default function BookingsPage() {
  return (
    <Page>
      <section className="grid grid-cols-1 gap-5 pt-6 xl:grid-cols-[1.75fr_1fr]">
        <HeroBanner />

        <Card>
          <CardHeader title="Quick Actions" action={<LinkAction>View All</LinkAction>} />
          <div className="grid grid-cols-3 gap-2.5">
            {actions.map((a) => (
              <Link
                key={a.label}
                href={a.href}
                className="group flex flex-col items-center gap-2 rounded-xl bg-subtle px-2 py-3.5 text-center transition-all hover:-translate-y-0.5 hover:bg-track"
              >
                <IconTile icon={a.icon} tone={a.tone} className="transition-transform group-hover:scale-110" />
                <span className="text-[12.5px] font-medium">{a.label}</span>
              </Link>
            ))}
          </div>
        </Card>
      </section>

      <section className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <BookingStat icon={Plane} tone="navy" value="24,580" delta="12%" label="Trips Booked" spark="red" />
        <BookingStat icon={IndianRupee} tone="violet" value="₹2.8 Cr" delta="18%" label="Travel Spend" spark="violet" points={[5, 8, 6, 9, 7, 11, 9, 12, 10, 14, 13]} />
        <BookingStat icon={Users} tone="green" value="1,240" delta="10%" label="Active Travellers" spark="green" points={[4, 6, 5, 8, 6, 7, 9, 8, 11, 10, 13]} />
        <BookingStat icon={CircleCheck} tone="amber" value="98.5%" delta="2.1%" label="Booking Success Rate" spark="amber" points={[7, 9, 6, 8, 10, 8, 11, 9, 12, 11, 14]} />
      </section>

      <section className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-[1.45fr_1fr]">
        <Performance />
        <Card>
          <CardHeader icon={CalendarDays} title="Upcoming Trips" action={<LinkAction>View All</LinkAction>} />
          <ul className="space-y-3.5">
            {trips.map((t) => (
              <li key={t.title} className="flex items-center gap-3.5">
                <CityArt city={t.city} className="h-[62px] w-[84px] shrink-0 rounded-xl" />
                <div className="min-w-0 flex-1 leading-tight">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-[14.5px] font-semibold">{t.title}</span>
                    <Pill tone={t.tone}>{t.status}</Pill>
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 text-[12px] text-muted">
                    <CalendarDays className="size-3.5 shrink-0" /> <span className="truncate">{t.dates}</span>
                  </div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-[12px] text-muted">
                    <Users className="size-3.5 shrink-0" /> <span className="truncate">{t.who}</span>
                  </div>
                </div>
                <button aria-label="More" className="rounded-md p-1 text-faint hover:bg-subtle hover:text-ink">
                  <MoreVertical className="size-4" />
                </button>
              </li>
            ))}
          </ul>
        </Card>
      </section>

      <section className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-[1fr_1.1fr_1.15fr]">
        <Card>
          <CardHeader icon={Globe} title="Travel by Region" />
          <div className="flex items-center gap-5">
            <Donut parts={regions.map((r) => ({ value: r.pct, color: r.color }))}>
              <div>
                <div data-num className="text-[22px] leading-none font-bold tabular">8,940</div>
                <div className="mt-1 text-[11px] text-muted">trips YTD</div>
              </div>
            </Donut>
            <ul className="flex-1 space-y-3 text-[13px]">
              {regions.map((r) => (
                <li key={r.label} className="flex items-center gap-2">
                  <span className="size-2 rounded-full" style={{ background: r.color }} />
                  <span className="flex-1">{r.label}</span>
                  <b className="tabular">{r.pct}%</b>
                </li>
              ))}
            </ul>
          </div>
        </Card>

        <Card>
          <CardHeader title="Recent Activities" action={<LinkAction>View All</LinkAction>} />
          <ul className="space-y-4">
            {activity.map((a) => (
              <li key={a.text} className="flex items-start gap-3">
                <IconTile icon={a.icon} tone={a.tone} className="size-8" />
                <span className="flex-1 text-[13px] leading-snug">{a.text}</span>
                <span className="shrink-0 text-[11.5px] text-faint">{a.time}</span>
              </li>
            ))}
          </ul>
        </Card>

        <div
          data-reveal
          className="relative min-h-[210px] overflow-hidden rounded-2xl bg-gradient-to-br from-[#0c4a6e] via-[#0e7490] to-[#14b8a6] p-6 text-white"
        >
          {/* stylised water villas */}
          <svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-0 h-1/2 w-full opacity-60" aria-hidden>
            <path d="M0 70 Q75 60 150 70 T300 70 V120 H0 Z" fill="#0b3b52" />
            {[40, 110, 180, 250].map((x) => (
              <g key={x}>
                <path d={`M${x - 18} 62 L${x} 48 L${x + 18} 62 Z`} fill="#3b2a1e" />
                <rect x={x - 14} y="62" width="28" height="10" fill="#5a3d28" />
                <rect x={x - 1} y="72" width="2" height="12" fill="#3b2a1e" />
              </g>
            ))}
          </svg>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0c1f3a]/70 to-transparent" />
          <div className="relative">
            <h2 className="text-[26px] leading-tight font-bold tracking-[-0.02em]">
              Discover
              <br />
              New Destinations
            </h2>
            <p className="mt-2 max-w-[220px] text-[13px] text-white/80">Curated corporate offsites, MICE &amp; group tours.</p>
            <button className="mt-4 inline-flex h-10 items-center gap-2 rounded-xl bg-[#fff] px-4 text-[14px] font-semibold text-[#16132f] transition-transform hover:-translate-y-0.5">
              Explore Now <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </section>
    </Page>
  );
}
