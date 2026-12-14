"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Car,
  ChevronRight,
  Download,
  FileText,
  Globe,
  Headphones,
  Info,
  Layers,
  MapPin,
  Plane,
  ReceiptText,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Button, Card, CardHeader, IconTile, Pill, PageHeader } from "@/components/ui";
import { Segmented } from "@/components/Segmented";
import { CityArt } from "@/components/travel";
import { cn } from "@/lib/cn";
import type { Tone } from "@/lib/tones";

type Step = { icon: LucideIcon; tone: Tone; when: string; title: string; sub: string; status: string; statusTone: Tone };
type Trip = {
  id: string;
  city: "dubai" | "singapore" | "bangkok";
  inDays: string;
  status: string;
  statusTone: Tone;
  title: string;
  route: string;
  dates: string;
  items: string;
  summary: string;
  steps: Step[];
};

const trips: Trip[] = [
  {
    id: "BK-24622",
    city: "dubai",
    inDays: "In 3 days",
    status: "Approved",
    statusTone: "green",
    title: "Dubai · client meeting",
    route: "Mumbai → Dubai · Client meeting",
    dates: "14 – 17 Dec 2026",
    items: "Flight · Hotel · Cab",
    summary: "Mon 14 Dec – Thu 17 Dec · 2 travellers · ₹74,600 · Cost centre CC-SALES-04",
    steps: [
      { icon: Plane, tone: "red", when: "Mon 14 Dec · 06:15", title: "IndiGo 6E-1407 · BOM T2 → DXB T1", sub: "PNR K7Q2ZD · Seat 14C · 15kg", status: "Ticketed", statusTone: "green" },
      { icon: Car, tone: "amber", when: "Mon 14 Dec · 08:45", title: "Airport pickup → JW Marriott Marquis", sub: "Driver details 2h before", status: "Confirmed", statusTone: "green" },
      { icon: Building2, tone: "violet", when: "14 – 17 Dec · 3 nights", title: "JW Marriott Marquis · Deluxe King", sub: "Breakfast · within ₹9,000 cap", status: "Confirmed", statusTone: "green" },
      { icon: BriefcaseBusiness, tone: "teal", when: "Tue 15 Dec · 11:30", title: "Client meeting · Emaar Square", sub: "Purpose logged for policy", status: "Info", statusTone: "slate" },
      { icon: Plane, tone: "red", when: "Thu 17 Dec · 19:40", title: "IndiGo 6E-1452 · DXB T1 → BOM T2", sub: "PNR K7Q2ZD · Seat 9A", status: "Ticketed", statusTone: "green" },
    ],
  },
  {
    id: "BK-24701",
    city: "singapore",
    inDays: "In 38 days",
    status: "Visa in progress",
    statusTone: "amber",
    title: "Singapore · APAC conference",
    route: "Mumbai → Singapore · APAC conference",
    dates: "18 – 22 Jan 2027",
    items: "Flight · Hotel · Visa",
    summary: "Mon 18 Jan – Fri 22 Jan · 1 traveller · ₹1,12,400 · Cost centre CC-SALES-04",
    steps: [
      { icon: Globe, tone: "teal", when: "Applied 8 Dec", title: "Singapore business visa · VISA-7731", sub: "Submitted to embassy · decision ≈ 13 Dec", status: "In progress", statusTone: "amber" },
      { icon: Plane, tone: "red", when: "Mon 18 Jan · 23:35", title: "Singapore Airlines SQ-423 · BOM T2 → SIN T3", sub: "Seat 32A · 30kg", status: "Ticketed", statusTone: "green" },
      { icon: Building2, tone: "violet", when: "19 – 22 Jan · 4 nights", title: "Marina Bay Sands · Deluxe", sub: "Conference rate · within cap", status: "Confirmed", statusTone: "green" },
      { icon: Plane, tone: "red", when: "Fri 22 Jan · 20:10", title: "SQ-422 · SIN T3 → BOM T2", sub: "Seat 30C", status: "Ticketed", statusTone: "green" },
    ],
  },
  {
    id: "BK-24788",
    city: "bangkok",
    inDays: "In 55 days",
    status: "Pending L1",
    statusTone: "amber",
    title: "Bangkok · team offsite",
    route: "Mumbai → Bangkok · Team offsite",
    dates: "4 – 7 Feb 2027",
    items: "Flight · Hotel · Insurance",
    summary: "Thu 4 Feb – Sun 7 Feb · 4 travellers · ₹1,46,800 · Group booking",
    steps: [
      { icon: CalendarDays, tone: "amber", when: "Raised 10 Dec", title: "Awaiting L2 approval · Vikram R.", sub: "Group fare held until 16 Dec", status: "Pending", statusTone: "amber" },
      { icon: Plane, tone: "red", when: "Thu 4 Feb · 07:20", title: "Thai Airways TG-318 · BOM → BKK", sub: "4 seats held", status: "On hold", statusTone: "slate" },
      { icon: Building2, tone: "violet", when: "4 – 7 Feb · 3 nights", title: "Novotel Sukhumvit · 2 rooms", sub: "Group rate", status: "On hold", statusTone: "slate" },
    ],
  },
];

const tools: { icon: LucideIcon; tone: Tone; title: string; sub: string; href: string }[] = [
  { icon: ReceiptText, tone: "green", title: "Add expense", sub: "Snap a receipt to a trip", href: "/expenses" },
  { icon: FileText, tone: "teal", title: "Visa & documents", sub: "Passport, visas, insurance", href: "/visa" },
  { icon: Headphones, tone: "red", title: "Travel desk 24/7", sub: "Chat, call or WhatsApp", href: "mailto:traveldesk@arikatravels.com" },
  { icon: MapPin, tone: "amber", title: "Share live itinerary", sub: "With manager or family", href: "#" },
];

export function MyTrips() {
  const [tab, setTab] = useState(0);
  const [active, setActive] = useState(0);
  const detail = useRef<HTMLDivElement>(null);
  const trip = trips[active];

  useGSAP(
    () => {
      gsap.from("[data-step]", { x: -10, autoAlpha: 0, duration: 0.35, stagger: 0.05, ease: "power2.out" });
      gsap.from("[data-hero]", { scale: 1.06, duration: 0.8, ease: "power2.out" });
    },
    { scope: detail, dependencies: [active], revertOnUpdate: true },
  );

  return (
    <>
      <PageHeader
        crumbs={<>Employee <span>/</span> My Trips</>}
        title="My trips"
        subtitle="Every booking, itinerary and change request in one place"
        actions={
          <>
            <Segmented
              value={tab}
              onChange={setTab}
              items={[
                { label: "Upcoming", count: 3 },
                { label: "Past", count: 18 },
                { label: "Cancelled", count: 1 },
              ]}
            />
            <Link href="/book">
              <Button arrow>Book a trip</Button>
            </Link>
          </>
        }
      />

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-[420px_1fr]">
        <div className="space-y-3.5">
          {tab === 0 ? (
            trips.map((t, i) => (
              <button
                key={t.id}
                data-reveal
                onClick={() => setActive(i)}
                className={cn(
                  "flex w-full items-center gap-4 rounded-2xl border bg-surface p-3 text-left transition-all",
                  i === active
                    ? "border-brand shadow-[0_0_0_1px_var(--color-brand),0_16px_32px_-22px_rgba(227,38,46,0.7)]"
                    : "border-line hover:border-ink/20",
                )}
              >
                <CityArt city={t.city} className="h-[96px] w-[96px] shrink-0 rounded-xl" />
                <div className="min-w-0 leading-tight">
                  <div className="text-[11px] font-bold tracking-[0.08em] text-brand uppercase">{t.inDays}</div>
                  <Pill tone={t.statusTone} className="mt-1.5">{t.status}</Pill>
                  <div className="mt-1.5 truncate text-[15.5px] font-semibold">{t.title}</div>
                  <div className="mt-1 flex items-center gap-1.5 text-[12.5px] text-muted">
                    <CalendarDays className="size-3.5" /> {t.dates}
                  </div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-[12.5px] text-muted">
                    <Layers className="size-3.5" /> {t.items}
                  </div>
                </div>
              </button>
            ))
          ) : (
            <Card className="py-10 text-center">
              <div className="text-[15px] font-semibold">{tab === 1 ? "18 past trips" : "1 cancelled trip"}</div>
              <p className="mt-1 text-[13px] text-muted">
                {tab === 1 ? "Your trip history will appear here once it is connected." : "Hyderabad · 2 Nov · refunded to card"}
              </p>
            </Card>
          )}

          <section
            data-reveal
            className="rounded-2xl bg-gradient-to-br from-side to-side-2 px-5 py-5 text-white"
          >
            <h2 className="flex items-center gap-2 text-[16px] font-semibold">
              <Globe className="size-4.5" /> Your 2026 in travel
            </h2>
            <div className="mt-4 grid grid-cols-4 gap-3">
              {[
                ["22", "trips"],
                ["41", "flights"],
                ["63", "hotel nights"],
                ["96%", "in policy"],
              ].map(([v, l]) => (
                <div key={l}>
                  <div data-num className="text-[24px] leading-none font-bold tabular">{v}</div>
                  <div className="mt-1 text-[11.5px] text-white/65">{l}</div>
                </div>
              ))}
            </div>
          </section>

          <Card>
            <CardHeader icon={Zap} title="Trip tools" />
            <ul className="space-y-2">
              {tools.map((t) => (
                <li key={t.title}>
                  <Link
                    href={t.href}
                    className="group flex items-center gap-3 rounded-xl bg-subtle px-3.5 py-2.5 transition-colors hover:bg-track"
                  >
                    <IconTile icon={t.icon} tone={t.tone} className="size-8" />
                    <div className="flex-1 leading-tight">
                      <div className="text-[13.5px] font-semibold">{t.title}</div>
                      <div className="text-[11.5px] text-muted">{t.sub}</div>
                    </div>
                    <ChevronRight className="size-4 text-faint transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div
          ref={detail}
          data-reveal
          className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface xl:sticky xl:top-[84px] xl:self-start"
        >
          <div className="relative h-[150px] overflow-hidden">
            <div data-hero className="absolute inset-0">
              <CityArt city={trip.city} className="size-full" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#16132f]/85 via-[#16132f]/35 to-transparent" />
            <div className="absolute inset-x-6 bottom-4 text-white">
              <div className="text-[11px] font-semibold tracking-[0.1em] text-white/75 uppercase">
                Trip · {trip.id} · Amend-ready
              </div>
              <div className="mt-1 flex flex-wrap items-end justify-between gap-2">
                <h2 className="text-[24px] leading-tight font-bold tracking-[-0.02em]">{trip.route}</h2>
                <Pill tone={trip.statusTone} className="bg-[#fff]">{trip.status}</Pill>
              </div>
              <div className="mt-1 text-[12.5px] text-white/75">{trip.summary}</div>
            </div>
          </div>

          <ol className="relative flex-1 px-6 py-5">
            <span className="absolute bottom-10 left-[42px] top-10 w-px bg-line" aria-hidden />
            {trip.steps.map((s) => (
              <li key={s.title} data-step className="relative flex gap-4 py-3">
                <IconTile icon={s.icon} tone={s.tone} className="relative z-10 ring-4 ring-surface" />
                <div className="min-w-0 flex-1 leading-tight">
                  <div className="text-[11px] font-semibold tracking-[0.06em] text-faint uppercase">{s.when}</div>
                  <div className="mt-1 text-[14.5px] font-semibold">{s.title}</div>
                  <div className="mt-0.5 text-[12.5px] text-muted">{s.sub}</div>
                </div>
                <Pill tone={s.statusTone} className="self-start">{s.status}</Pill>
              </li>
            ))}
          </ol>

          <div className="flex flex-wrap items-center gap-3 border-t border-line px-6 py-4">
            <span className="flex items-center gap-1.5 text-[12.5px] text-muted">
              <Info className="size-4" /> Changes create a linked Amendment ID
            </span>
            <div className="ml-auto flex gap-3">
              <Button variant="outline" icon={Download}>Download e-ticket</Button>
              <Button>
                Request change <ArrowRight className="size-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
