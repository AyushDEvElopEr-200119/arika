"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Bell, Check, Clock, Filter, ShieldCheck, Ticket, TriangleAlert, Undo2 } from "lucide-react";
import { Card, Pill, th, td } from "@/components/ui";
import { Segmented } from "@/components/Segmented";
import { cn } from "@/lib/cn";
import type { Tone } from "@/lib/tones";

type Status = "Pending" | "Approved" | "Rejected" | "Draft" | "Withdrawn";
type Req = {
  id: string;
  title: string;
  kind: string;
  dates: string;
  amount: string;
  stage: string;
  status: Status;
  chain: { title: string; sub: string; state: "done" | "wait" | "todo" | "fail" }[];
  policy: { ok: boolean; text: string };
};

const tone: Record<Status, Tone> = {
  Pending: "amber",
  Approved: "green",
  Rejected: "red",
  Draft: "slate",
  Withdrawn: "slate",
};

const initial: Req[] = [
  {
    id: "REQ-2091", title: "Bengaluru · team offsite", kind: "Flight + hotel", dates: "18–19 Dec", amount: "₹18,240", stage: "L1 · Rahul S.", status: "Pending",
    chain: [
      { title: "Submitted", sub: "You · 10 Dec 09:12", state: "done" },
      { title: "L1 · Reporting manager", sub: "Rahul Shah · waiting 5h", state: "wait" },
      { title: "Travel desk ticketing", sub: "Arika Ops · after approval", state: "todo" },
    ],
    policy: { ok: true, text: "Within policy · fare ₹6,120 below cap" },
  },
  {
    id: "REQ-2104", title: "Bangkok · offsite", kind: "Group · 4 pax", dates: "4–7 Feb", amount: "₹1,46,800", stage: "L2 · Vikram R.", status: "Pending",
    chain: [
      { title: "Submitted", sub: "You · 10 Dec 15:40", state: "done" },
      { title: "L1 · Reporting manager", sub: "Rahul Shah · approved 11 Dec", state: "done" },
      { title: "L2 · Department head", sub: "Vikram Rao · waiting 1d", state: "wait" },
      { title: "Travel desk ticketing", sub: "Arika Ops · after approval", state: "todo" },
    ],
    policy: { ok: true, text: "Group booking · needs L2 above ₹1L" },
  },
  {
    id: "REQ-2048", title: "Dubai · client meeting", kind: "Flight + hotel + cab", dates: "14–17 Dec", amount: "₹74,600", stage: "Ticketed", status: "Approved",
    chain: [
      { title: "Submitted", sub: "You · 2 Dec", state: "done" },
      { title: "L1 · Reporting manager", sub: "Rahul Shah · approved 2 Dec", state: "done" },
      { title: "Travel desk ticketing", sub: "Ticketed · PNR K7Q2ZD", state: "done" },
    ],
    policy: { ok: true, text: "Within policy" },
  },
  {
    id: "REQ-2077", title: "Singapore · conference", kind: "Visa + flight", dates: "18–22 Jan", amount: "₹1,12,400", stage: "Travel desk", status: "Approved",
    chain: [
      { title: "Submitted", sub: "You · 5 Dec", state: "done" },
      { title: "L1 · Reporting manager", sub: "Rahul Shah · approved 6 Dec", state: "done" },
      { title: "Travel desk ticketing", sub: "Visa in progress", state: "wait" },
    ],
    policy: { ok: true, text: "Within policy · conference exception" },
  },
  {
    id: "REQ-2033", title: "Delhi · sales review", kind: "Flight", dates: "9 Dec", amount: "₹31,900", stage: "L1 · Rahul S.", status: "Rejected",
    chain: [
      { title: "Submitted", sub: "You · 1 Dec", state: "done" },
      { title: "L1 · Reporting manager", sub: "Rejected · fare above cap", state: "fail" },
    ],
    policy: { ok: false, text: "Fare ₹11,900 above the ₹20,000 cap" },
  },
  {
    id: "REQ-2110", title: "Pune · customer visit", kind: "Rail + cab", dates: "22 Dec", amount: "₹4,180", stage: "—", status: "Draft",
    chain: [{ title: "Not submitted", sub: "Draft saved 11 Dec", state: "todo" }],
    policy: { ok: true, text: "Within policy" },
  },
];

const filters: (Status | null)[] = [null, "Pending", "Approved", "Rejected"];

export function RequestsDesk() {
  const [reqs, setReqs] = useState(initial);
  const [filter, setFilter] = useState(0);
  const [selectedId, setSelectedId] = useState("REQ-2091");
  const [toast, setToast] = useState<{ text: string; undo?: () => void } | null>(null);
  const panel = useRef<HTMLDivElement>(null);

  const rows = reqs.filter((r) => !filters[filter] || r.status === filters[filter]);
  const sel = reqs.find((r) => r.id === selectedId) ?? reqs[0];
  const count = (s: Status | null) => (s ? reqs.filter((r) => r.status === s).length : reqs.length);

  useGSAP(
    () => {
      gsap.from("[data-chain]", { y: 8, autoAlpha: 0, duration: 0.3, stagger: 0.06, ease: "power2.out" });
    },
    { scope: panel, dependencies: [selectedId], revertOnUpdate: true },
  );

  const withdraw = () => {
    const prev = reqs;
    setReqs((rs) => rs.map((r) => (r.id === sel.id ? { ...r, status: "Withdrawn", stage: "—" } : r)));
    setToast({ text: `${sel.id} withdrawn`, undo: () => setReqs(prev) });
  };

  const nudge = () => setToast({ text: `Reminder sent to ${sel.stage.replace(/^L\d · /, "")}` });

  const dot = (state: Req["chain"][number]["state"]) =>
    ({
      done: "bg-ok text-white",
      wait: "bg-warn text-white",
      todo: "bg-track text-muted",
      fail: "bg-brand text-white",
    })[state];

  return (
    <section className="mt-5 grid grid-cols-1 gap-5 wide:grid-cols-[1fr_330px]">
      <Card className="min-w-0 p-4">
        <div className="mb-3 flex flex-wrap items-center gap-3">
          <Segmented
            value={filter}
            onChange={setFilter}
            items={filters.map((f) => ({ label: f ?? "All", count: count(f) }))}
          />
          <button className="ml-auto inline-flex h-9 items-center gap-1.5 rounded-xl border border-line px-3 text-[13px] font-medium transition-colors hover:border-ink/25">
            <Filter className="size-4" /> Filter
          </button>
        </div>
        <div className="overflow-x-auto rounded-xl border border-line">
          <table className="w-full min-w-[640px]">
            <thead className="bg-subtle">
              <tr>
                <th className={cn(th, "pl-4")}>Request</th>
                <th className={th}>Dates</th>
                <th className={cn(th, "text-right")}>Amount</th>
                <th className={th}>Stage</th>
                <th className={cn(th, "pr-4 text-right")}>Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr
                  key={r.id}
                  onClick={() => setSelectedId(r.id)}
                  className={cn(
                    "cursor-pointer border-t border-line transition-colors",
                    r.id === sel.id ? "bg-brand/[0.04]" : "hover:bg-subtle",
                  )}
                >
                  <td className={cn(td, "relative pl-4")}>
                    {r.id === sel.id && <span className="absolute inset-y-2 left-0 w-[3px] rounded-r bg-brand" />}
                    <div className="font-semibold">{r.title}</div>
                    <div className="text-[11.5px] text-faint">
                      {r.id} · {r.kind}
                    </div>
                  </td>
                  <td className={td}>{r.dates}</td>
                  <td className={cn(td, "text-right tabular")}>{r.amount}</td>
                  <td className={td}>{r.stage}</td>
                  <td className={cn(td, "pr-4 text-right")}>
                    <Pill tone={tone[r.status]}>{r.status}</Pill>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div ref={panel} className="xl:sticky xl:top-[84px] xl:self-start">
        <Card>
          <div className="flex items-center justify-between">
            <span className="font-mono text-[12px] text-muted">{sel.id}</span>
            <Pill tone={tone[sel.status]}>{sel.status}</Pill>
          </div>
          <h2 className="mt-1 text-[18px] font-semibold">{sel.title}</h2>

          <ol className="relative mt-4 space-y-4">
            <span className="absolute bottom-3 left-[13px] top-3 w-px bg-line" aria-hidden />
            {sel.chain.map((c, i) => (
              <li key={c.title} data-chain className="relative flex gap-3">
                <span className={cn("relative z-10 grid size-7 shrink-0 place-items-center rounded-full ring-4 ring-surface", dot(c.state))}>
                  {c.state === "done" ? (
                    <Check className="size-3.5" strokeWidth={3} />
                  ) : c.state === "wait" ? (
                    <Clock className="size-3.5" strokeWidth={2.6} />
                  ) : c.state === "fail" ? (
                    <TriangleAlert className="size-3.5" strokeWidth={2.6} />
                  ) : i === sel.chain.length - 1 ? (
                    <Ticket className="size-3.5" />
                  ) : (
                    <span className="text-[11px] font-bold">{i + 1}</span>
                  )}
                </span>
                <div className="leading-tight">
                  <div className="text-[14px] font-semibold">{c.title}</div>
                  <div className={cn("text-[12px]", c.state === "wait" ? "text-[#d98200]" : "text-muted")}>{c.sub}</div>
                </div>
              </li>
            ))}
          </ol>

          <div
            className={cn(
              "mt-4 flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-[12.5px] font-medium",
              sel.policy.ok ? "bg-ok/10 text-ok" : "bg-brand/10 text-brand",
            )}
          >
            {sel.policy.ok ? <ShieldCheck className="size-4" /> : <TriangleAlert className="size-4" />}
            {sel.policy.text}
          </div>

          {sel.status === "Pending" && (
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                onClick={withdraw}
                className="h-11 rounded-full border border-danger/40 text-[14px] font-medium text-danger transition-colors hover:bg-danger/5"
              >
                Withdraw
              </button>
              <button
                onClick={nudge}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand/[0.08] text-[14px] font-medium text-brand transition-colors hover:bg-brand/[0.14]"
              >
                <Bell className="size-4" /> Nudge approver
              </button>
            </div>
          )}
          {sel.status === "Draft" && (
            <button className="mt-4 h-11 w-full rounded-xl bg-brand text-[14px] font-semibold text-white transition-colors hover:bg-brand-600">
              Continue draft
            </button>
          )}
        </Card>

        {toast && (
          <div className="mt-3 flex items-center gap-3 rounded-xl bg-night px-4 py-3 text-[13px] text-white">
            <Check className="size-4 text-ok" />
            <span className="flex-1">{toast.text}</span>
            {toast.undo && (
              <button
                onClick={() => {
                  toast.undo?.();
                  setToast(null);
                }}
                className="inline-flex items-center gap-1 font-semibold text-white/80 hover:text-white"
              >
                <Undo2 className="size-3.5" /> Undo
              </button>
            )}
            <button onClick={() => setToast(null)} className="text-white/50 hover:text-white" aria-label="Dismiss">
              ×
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
