"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  Check,
  Clock,
  CreditCard,
  Lock,
  MoreHorizontal,
  Pencil,
  Plane,
  RefreshCw,
  Wallet,
  X,
  type LucideIcon,
} from "lucide-react";
import { Button, Card, IconTile, Pill } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { Tone } from "@/lib/tones";

type Step = { role: string; who: string; state: "done" | "pending" | "waiting" };

type Request = {
  id: string;
  icon: LucideIcon;
  tone: Tone;
  title: string;
  sub: string;
  amount: string;
  due: string;
  dueTone: Tone;
  ref: string;
  heading: string;
  sla: string;
  slaNote: string;
  stats: { label: string; value: string; note: string }[];
  requester: string;
  message: string;
  chain: Step[];
  conditional?: string;
};

// The credit-limit request mirrors the Figma screen; the other three are sample
// data in the same shape so the list is clickable.
const requests: Request[] = [
  {
    id: "credit",
    icon: CreditCard,
    tone: "violet",
    title: "Credit limit extension",
    sub: "Zenith Pharma · ₹50L → ₹65L · by Dev J.",
    amount: "₹15L",
    due: "2h left",
    dueTone: "amber",
    ref: "APR-3318 · Credit",
    heading: "Credit limit extension · Zenith Pharma",
    sla: "SLA 2h 04m",
    slaNote: "Escalates to CFO",
    stats: [
      { label: "Current limit", value: "₹50L", note: "used 92%" },
      { label: "Requested", value: "₹65L", note: "+₹15L · 90 days" },
      { label: "Outstanding", value: "₹16.2L", note: "₹9.9L over 90d" },
      { label: "12-mo revenue", value: "₹3.4 Cr", note: "margin 10.8%" },
    ],
    requester: "Dev Joshi",
    message:
      "“Zenith has the annual MICE offsite (120 pax, Goa) in January. Without the extension we can’t hold group fares this week. Finance has their PO for ₹42L.”",
    chain: [
      { role: "Maker · Sales", who: "Dev Joshi · 10:12", state: "done" },
      { role: "Checker · Finance", who: "You · pending", state: "pending" },
      { role: "CFO (if > ₹10L)", who: "Ritu Malhotra", state: "waiting" },
    ],
    conditional: "Approve ₹60L with condition",
  },
  {
    id: "refund",
    icon: RefreshCw,
    tone: "red",
    title: "Refund above ₹1L",
    sub: "REF-0412 · Arcadia Retail · group cancel",
    amount: "₹1.38L",
    due: "Breached",
    dueTone: "red",
    ref: "REF-0412 · Refund",
    heading: "Refund above ₹1L · Arcadia Retail",
    sla: "SLA breached",
    slaNote: "Escalated to Ops lead",
    stats: [
      { label: "Refund amount", value: "₹1.38L", note: "group cancel" },
      { label: "Supplier refund", value: "₹1.21L", note: "awaiting airline" },
      { label: "Cancellation fee", value: "₹17K", note: "per fare rules" },
      { label: "Account", value: "Arcadia", note: "refund queue ageing" },
    ],
    requester: "Operations",
    message: "“Group of 14 cancelled due to event postponement. Requesting full refund to corporate wallet.”",
    chain: [
      { role: "Maker · Ops", who: "Karan M. · 09:02", state: "done" },
      { role: "Checker · Finance", who: "You · pending", state: "pending" },
    ],
  },
  {
    id: "fare",
    icon: Plane,
    tone: "amber",
    title: "Fare override",
    sub: "BK-24631 · Nexora · fare +₹8,600",
    amount: "₹8,600",
    due: "6h left",
    dueTone: "amber",
    ref: "BK-24631 · Override",
    heading: "Fare override · Nexora Technologies",
    sla: "SLA 6h",
    slaNote: "Auto-expires at fare deadline",
    stats: [
      { label: "Published fare", value: "₹24,400", note: "IndiGo" },
      { label: "Override", value: "+₹8,600", note: "manual" },
      { label: "Margin impact", value: "-1.2%", note: "on booking" },
      { label: "Account", value: "Nexora", note: "priority client" },
    ],
    requester: "Sales",
    message: "“Client needs the earlier flight for a board meeting; only higher fare bucket available.”",
    chain: [
      { role: "Maker · Sales", who: "Karan M. · 11:40", state: "done" },
      { role: "Checker · Finance", who: "You · pending", state: "pending" },
    ],
  },
  {
    id: "supplier",
    icon: Wallet,
    tone: "green",
    title: "Supplier payment release",
    sub: "Zentrum Hub · Nov settlement",
    amount: "₹22.4L",
    due: "1d left",
    dueTone: "slate",
    ref: "PAY-0871 · Supplier",
    heading: "Supplier payment release · Zentrum Hub",
    sla: "SLA 1d",
    slaNote: "Nov settlement cycle",
    stats: [
      { label: "Statement", value: "₹64.8L", note: "Nov 2026" },
      { label: "This release", value: "₹22.4L", note: "tranche 2" },
      { label: "Reconciled", value: "100%", note: "matched" },
      { label: "Bookings", value: "418", note: "hotels" },
    ],
    requester: "Finance",
    message: "“Reconciliation matched against Finbook. Releasing tranche 2 of the November settlement.”",
    chain: [
      { role: "Maker · Finance", who: "Rhea V. · 08:30", state: "done" },
      { role: "Checker · Finance", who: "You · pending", state: "pending" },
    ],
  },
];

type Decision = "approved" | "rejected" | "conditional";

export function ApprovalsDesk() {
  const [selected, setSelected] = useState(0);
  const [decisions, setDecisions] = useState<Record<string, Decision>>({});
  const [remarks, setRemarks] = useState("");
  const detail = useRef<HTMLDivElement>(null);
  const req = requests[selected];
  const decision = decisions[req.id];

  useGSAP(
    () => {
      gsap.from("[data-detail]", { y: 14, autoAlpha: 0, duration: 0.45, stagger: 0.05, ease: "power2.out" });
    },
    { scope: detail, dependencies: [selected], revertOnUpdate: true },
  );

  const decide = (d: Decision) => setDecisions((prev) => ({ ...prev, [req.id]: d }));

  return (
    <section className="grid grid-cols-1 gap-5 wide:grid-cols-[400px_1fr]">
      <ul className="space-y-3">
        {requests.map((r, i) => {
          const on = i === selected;
          const done = decisions[r.id];
          return (
            <li key={r.id} data-reveal>
              <button
                onClick={() => {
                  setSelected(i);
                  setRemarks("");
                }}
                className={cn(
                  "flex w-full items-center gap-3.5 rounded-2xl border bg-surface px-4 py-4 text-left transition-all",
                  on
                    ? "border-brand shadow-[0_0_0_1px_var(--color-brand),0_14px_30px_-18px_rgba(227,38,46,0.55)]"
                    : "border-line hover:border-ink/20",
                )}
              >
                <IconTile icon={r.icon} tone={r.tone} />
                <div className="min-w-0 flex-1">
                  <div className="text-[14.5px] font-semibold">{r.title}</div>
                  <div className="text-[12px] leading-snug text-muted">{r.sub}</div>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <span className="text-[15px] font-bold tabular">{r.amount}</span>
                  {done ? (
                    <Pill tone={done === "rejected" ? "red" : "green"}>
                      {done === "rejected" ? "Rejected" : "Approved"}
                    </Pill>
                  ) : (
                    <Pill tone={r.dueTone}>{r.due}</Pill>
                  )}
                </div>
              </button>
            </li>
          );
        })}
      </ul>

      <Card className="flex min-h-[640px] flex-col p-6">
        <div ref={detail} className="flex flex-1 flex-col">
          <div data-detail className="flex items-start gap-3.5">
            <IconTile icon={req.icon} tone={req.tone} className="size-11 rounded-xl" />
            <div className="min-w-0 flex-1">
              <div className="text-[11.5px] font-semibold tracking-[0.1em] text-muted uppercase">{req.ref}</div>
              <h2 className="text-[19px] font-bold tracking-[-0.015em]">{req.heading}</h2>
            </div>
            <div className="rounded-xl bg-warn/12 px-3 py-2 text-right">
              <div className="text-[14px] font-bold text-[#d98200]">{req.sla}</div>
              <div className="text-[11px] text-muted">{req.slaNote}</div>
            </div>
          </div>

          <div data-detail className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4 wide:grid-cols-2 min-[1500px]:grid-cols-4">
            {req.stats.map((s, i) => (
              <div key={s.label} className={i === 1 ? "hero-blue rounded-2xl px-4 py-3.5" : "glass rounded-2xl border border-line px-4 py-3.5"}>
                <div className={i === 1 ? "text-[11.5px] font-medium tracking-[0.1em] text-white/80 uppercase" : "text-[11.5px] font-medium tracking-[0.1em] text-heading uppercase"}>{s.label}</div>
                <div className={i === 1 ? "mt-1.5 text-[22px] font-semibold tracking-[-0.015em] tabular" : "mt-1.5 text-[22px] font-semibold tracking-[-0.015em] text-heading tabular"}>{s.value}</div>
                <div className={i === 1 ? "text-[11.5px] text-white/75" : "text-[11.5px] text-muted"}>{s.note}</div>
              </div>
            ))}
          </div>

          <div data-detail className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-[1fr_260px]">
            <div>
              <div className="text-[14.5px] font-semibold">Request from {req.requester}</div>
              <blockquote className="mt-2.5 rounded-xl bg-subtle px-4 py-3.5 text-[13px] leading-relaxed text-ink/85">
                {req.message}
              </blockquote>
            </div>
            <div>
              <div className="text-[14.5px] font-semibold">Approval chain</div>
              <ol className="relative mt-3 space-y-5">
                <span className="absolute bottom-3 left-[11px] top-3 w-px bg-line" aria-hidden />
                {req.chain.map((s, i) => {
                  const state =
                    s.state === "pending" && decision ? "done" : s.state;
                  return (
                    <li key={i} className="relative flex items-start gap-3">
                      <span
                        className={cn(
                          "relative z-10 grid size-6 shrink-0 place-items-center rounded-full text-white",
                          state === "done" && "bg-ok",
                          state === "pending" && "bg-warn",
                          state === "waiting" && "bg-track",
                        )}
                      >
                        {state === "done" && <Check className="size-3.5" strokeWidth={3} />}
                        {state === "pending" && <Clock className="size-3.5" strokeWidth={2.6} />}
                        {state === "waiting" && <MoreHorizontal className="size-3.5" />}
                      </span>
                      <div className="leading-tight">
                        <div className="text-[13.5px] font-semibold">{s.role}</div>
                        <div className="text-[12px] text-muted">
                          {s.state === "pending" && decision ? `You · ${decision}` : s.who}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          <div className="flex-1" />

          <label
            data-detail
            className="mt-8 flex items-center gap-2.5 rounded-xl border border-line px-4 py-3 focus-within:border-ink/25"
          >
            <Pencil className="size-4 text-faint" />
            <input
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              placeholder="Add remarks (mandatory for conditional approval)…"
              className="flex-1 bg-transparent text-[13.5px] outline-none placeholder:text-faint"
            />
          </label>

          <div data-detail className="mt-4 flex flex-wrap items-center gap-3">
            <span className="mr-auto flex items-center gap-1.5 text-[12.5px] text-muted">
              <Lock className="size-3.5" /> Audit-logged
            </span>
            {decision ? (
              <div className="flex items-center gap-3">
                <Pill tone={decision === "rejected" ? "red" : "green"} className="px-3.5 py-2 text-[13.5px]">
                  {decision === "rejected"
                    ? "Rejected"
                    : decision === "conditional"
                      ? "Approved with condition"
                      : "Approved"}
                </Pill>
                <button
                  onClick={() =>
                    setDecisions((prev) => {
                      const next = { ...prev };
                      delete next[req.id];
                      return next;
                    })
                  }
                  className="text-[13px] font-medium text-muted underline-offset-2 hover:underline"
                >
                  Undo
                </button>
              </div>
            ) : (
              <>
                <Button variant="danger" icon={X} onClick={() => decide("rejected")}>
                  Reject
                </Button>
                {req.conditional && (
                  <Button
                    variant="outline"
                    disabled={!remarks.trim()}
                    title={remarks.trim() ? undefined : "Add remarks first"}
                    onClick={() => decide("conditional")}
                    className="disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {req.conditional}
                  </Button>
                )}
                <Button arrow onClick={() => decide("approved")}>
                  Approve
                </Button>
              </>
            )}
          </div>
        </div>
      </Card>
    </section>
  );
}
