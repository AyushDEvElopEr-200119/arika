import type { Metadata } from "next";
import {
  CalendarDays,
  ChevronDown,
  CircleCheck,
  Clock,
  IndianRupee,
  Plus,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { Page } from "@/components/motion/Page";
import { Avatar, Button, PageHeader, StatCard } from "@/components/ui";
import { Segmented } from "@/components/Segmented";
import { cn } from "@/lib/cn";
import { fill, type Tone } from "@/lib/tones";

export const metadata: Metadata = { title: "Sales Pipeline" };

type Lead = {
  name: string;
  desc: string;
  product: string;
  source: string;
  value: string;
  owner: string;
  ownerTone: Tone;
  due: string;
  dueKind?: "overdue" | "won";
};

type Column = { stage: string; count: number; total: string; tone: Tone; leads: Lead[] };

const columns: Column[] = [
  {
    stage: "New Lead",
    count: 18,
    total: "₹62L",
    tone: "slate",
    leads: [
      { name: "Bluepeak Logistics", desc: "Corporate travel onboarding", product: "Flights · Hotels", source: "Website", value: "₹18L", owner: "AT", ownerTone: "teal", due: "Today" },
      { name: "Meridian Schools", desc: "Annual educational tour", product: "Holidays · Groups", source: "WhatsApp", value: "₹9.4L", owner: "SR", ownerTone: "violet", due: "Tomorrow" },
      { name: "Kavya Rao", desc: "Bali honeymoon package", product: "Holidays", source: "Campaign", value: "₹3.2L", owner: "AT", ownerTone: "teal", due: "15 Dec" },
    ],
  },
  {
    stage: "Contacted",
    count: 12,
    total: "₹88L",
    tone: "red",
    leads: [
      { name: "Orbit FinServ", desc: "Quarterly sales offsite", product: "MICE · 60 pax", source: "Referral", value: "₹42L", owner: "KM", ownerTone: "red", due: "Overdue 1d", dueKind: "overdue" },
      { name: "Zenith Pharma", desc: "Visa + travel for 12 MRs", product: "Visa · Flights", source: "Inbound call", value: "₹11L", owner: "SR", ownerTone: "violet", due: "16 Dec" },
    ],
  },
  {
    stage: "Quotation Sent",
    count: 9,
    total: "₹1.4 Cr",
    tone: "violet",
    leads: [
      { name: "Nexora Technologies", desc: "Dubai leadership summit", product: "MICE · 120 pax", source: "Account", value: "₹96L", owner: "KM", ownerTone: "red", due: "Q-v3 · 17 Dec" },
      { name: "Arcadia Retail", desc: "Store-manager incentive trip", product: "Holidays · 40 pax", source: "Campaign", value: "₹38L", owner: "DJ", ownerTone: "green", due: "Overdue 2d", dueKind: "overdue" },
    ],
  },
  {
    stage: "Negotiation",
    count: 6,
    total: "₹1.1 Cr",
    tone: "amber",
    leads: [
      { name: "Helix Motors", desc: "Dealer meet · Bangkok", product: "MICE · Groups", source: "Referral", value: "₹74L", owner: "PN", ownerTone: "amber", due: "18 Dec" },
      { name: "Sanjay Gupta", desc: "Europe family tour", product: "Holidays · Forex", source: "Website", value: "₹8.6L", owner: "AT", ownerTone: "teal", due: "19 Dec" },
    ],
  },
  {
    stage: "Won",
    count: 14,
    total: "₹1.9 Cr",
    tone: "green",
    leads: [
      { name: "Bluestone Infra", desc: "Corporate CSBT activation", product: "CSBT · Annual", source: "Account", value: "₹1.2 Cr", owner: "PN", ownerTone: "amber", due: "To Ops", dueKind: "won" },
      { name: "Lumen Labs", desc: "Team offsite · Goa", product: "Holidays · 35 pax", source: "WhatsApp", value: "₹14L", owner: "DJ", ownerTone: "green", due: "To Ops", dueKind: "won" },
    ],
  },
];

const filters = [
  ["Owner", "All salespeople"],
  ["Product", "All verticals"],
  ["Source", "All sources"],
  ["Follow-up", "Next 7 days"],
];

export default function SalesPage() {
  return (
    <Page>
      <PageHeader
        crumbs={<>Supervision <span>/</span> Sales &amp; CRM</>}
        title="Sales Pipeline"
        subtitle="Leads, follow-ups, quotation versions and conversion — handoff to Operations on win"
        actions={
          <>
            <Segmented
              items={[
                { label: "Pipeline" },
                { label: "Leads", count: 312 },
                { label: "Quotations", count: 46 },
                { label: "Accounts" },
              ]}
            />
            <Button arrow>New Lead</Button>
          </>
        }
      />

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={TrendingUp} tone="navy" value="₹4.6 Cr" delta="14%" label="Open pipeline value" sparkTone="red" />
        <StatCard icon={Users} tone="violet" value="312" delta="9%" label="Leads this month" sparkTone="violet" points={[5, 7, 4, 6, 9, 7, 10, 12, 9, 13, 14]} />
        <StatCard icon={Target} tone="green" value="24.8%" delta="3.2%" label="Lead → booking conversion" sparkTone="green" points={[6, 4, 7, 9, 6, 8, 10, 8, 11, 13, 12]} />
        <StatCard icon={IndianRupee} tone="amber" value="₹1.9 Cr" delta="71%" label="Monthly target achieved" sparkTone="amber" points={[4, 7, 5, 8, 10, 7, 9, 12, 10, 13, 15]} />
      </section>

      <div data-reveal className="mt-5 flex flex-wrap items-center gap-2.5">
        {filters.map(([k, v]) => (
          <button
            key={k}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-line bg-surface px-3 text-[13px] transition-colors hover:border-ink/25"
          >
            <span className="text-muted">{k}:</span>
            <span className="font-semibold">{v}</span>
            <ChevronDown className="size-4 text-muted" />
          </button>
        ))}
        <span className="ml-auto inline-flex h-8 items-center gap-1.5 rounded-full bg-brand/10 px-3 text-[13px] font-medium text-brand">
          <Clock className="size-3.5" /> 7 follow-ups overdue
        </span>
      </div>

      <div className="-mx-4 mt-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0" data-lenis-prevent-wheel>
        <div className="grid min-w-[1060px] grid-cols-5 gap-3.5">
          {columns.map((col) => (
            <div key={col.stage} data-reveal className="flex flex-col rounded-2xl bg-sunken p-3">
              <div className="flex items-center gap-2 px-1 pb-2.5">
                <span className={cn("size-2 rounded-full", fill[col.tone])} />
                <span className="text-[14px] font-semibold">{col.stage}</span>
                <span className="rounded-full bg-surface px-2 text-[11.5px] leading-5 font-semibold text-muted">
                  {col.count}
                </span>
                <span className="ml-auto text-[12.5px] text-muted tabular">{col.total}</span>
              </div>
              <div className={cn("mb-3 h-[3px] rounded-full", fill[col.tone])} />

              <div className="flex flex-col gap-3">
                {col.leads.map((l) => (
                  <article
                    key={l.name}
                    className="cursor-grab rounded-xl bg-surface p-3.5 shadow-[0_1px_2px_rgba(22,19,47,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-16px_rgba(22,19,47,0.35)]"
                  >
                    <div className="flex items-start gap-2">
                      <div className="min-w-0 flex-1">
                        <h3 className="text-[14px] leading-tight font-semibold">{l.name}</h3>
                        <p className="mt-0.5 text-[11.5px] leading-snug text-muted">{l.desc}</p>
                      </div>
                      <Avatar initials={l.owner} tone={l.ownerTone} className="size-6 text-[9px]" />
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      <span className="rounded-md bg-brand/10 px-1.5 py-0.5 text-[11.5px] font-medium text-brand">
                        {l.product}
                      </span>
                      <span className="rounded-md bg-track px-1.5 py-0.5 text-[11.5px] text-muted">
                        {l.source}
                      </span>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-[15px] font-bold tabular">{l.value}</span>
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-medium",
                          l.dueKind === "overdue" && "bg-danger/10 text-danger",
                          l.dueKind === "won" && "bg-ok/10 text-ok",
                          !l.dueKind && "bg-track text-muted",
                        )}
                      >
                        {l.dueKind === "won" ? (
                          <CircleCheck className="size-3" />
                        ) : (
                          <CalendarDays className="size-3" />
                        )}
                        {l.due}
                      </span>
                    </div>
                  </article>
                ))}
                <button className="flex h-9 items-center justify-center gap-1.5 rounded-xl border border-dashed border-line text-[13px] font-medium text-muted transition-colors hover:border-brand/50 hover:text-brand">
                  <Plus className="size-4" /> Add lead
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Page>
  );
}
