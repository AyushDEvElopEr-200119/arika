"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Building2, Check, CircleCheck, Clock, Filter, Plane, TriangleAlert, Undo2, X } from "lucide-react";
import { Avatar, Button, PageHeader, Pill } from "@/components/ui";
import { Segmented } from "@/components/Segmented";
import { cn } from "@/lib/cn";
import type { Tone } from "@/lib/tones";

type Check_ = { ok: boolean; label: string; value: string };
type Req = {
  id: string;
  initials: string;
  tone: Tone;
  name: string;
  role: string;
  dept: string;
  amount: string;
  pax: number;
  kind: "flight" | "hotel";
  trip: string;
  flag: string;
  flagTone: Tone;
  sla: string;
  slaBreached?: boolean;
  facts: [string, string, string][];
  exception?: { text: string; reason: string };
  checks: Check_[];
  audit: { text: string; sub: string }[];
};

const requests: Req[] = [
  {
    id: "REQ-2048", initials: "RS", tone: "red", name: "Rahul Sharma", role: "Senior Account Manager · Sales · Cost centre CC-SALES-04", dept: "Sales · Nexora",
    amount: "₹52,400", pax: 2, kind: "flight", trip: "BOM → DXB · 14–17 Dec", flag: "Out of policy", flagTone: "red", sla: "2h 10m",
    facts: [
      ["Flight", "Emirates EK-505", "BOM 04:30 → DXB 06:20"],
      ["Dates", "14 – 17 Dec 2026", "3 nights · Round trip"],
      ["Fare", "₹26,200 × 2", "Cap ₹20,000 · +₹6,200"],
      ["Total", "₹52,400", "Incl. taxes · Refundable"],
    ],
    exception: {
      text: "Fare exceeds economy cap by ₹6,200 per traveller. Preferred airlines (IndiGo / Akasa) arrive after the 07:30 client pickup.",
      reason: "Client requested early arrival for site visit.",
    },
    checks: [
      { ok: false, label: "Economy fare cap", value: "₹20,000 · exceeded" },
      { ok: true, label: "Advance purchase", value: "7 days · met" },
      { ok: false, label: "Preferred airline", value: "Emirates · not preferred" },
      { ok: true, label: "Previous exceptions", value: "2 this quarter" },
    ],
    audit: [
      { text: "Request created from search · fare rechecked", sub: "Today 09:12 · Rahul Sharma" },
      { text: "Policy engine flagged: FARE_CAP_EXCEEDED", sub: "Today 09:12 · System" },
      { text: "L1 approved with remarks “Valid client need”", sub: "Today 10:03 · Priya Nair" },
    ],
  },
  {
    id: "REQ-2051", initials: "AK", tone: "violet", name: "Ananya Kapoor", role: "Brand Lead · Marketing · Cost centre CC-MKT-05", dept: "Marketing · Nexora",
    amount: "₹1,18,600", pax: 2, kind: "flight", trip: "DEL → SIN · 18–22 Dec", flag: "Within policy", flagTone: "green", sla: "5h",
    facts: [
      ["Flight", "IndiGo 6E-1011", "DEL 08:10 → SIN 16:20"],
      ["Dates", "18 – 22 Dec 2026", "4 nights · Round trip"],
      ["Fare", "₹38,300 × 2", "Cap ₹1,10,000 · within"],
      ["Total", "₹1,18,600", "Flight + hotel"],
    ],
    checks: [
      { ok: true, label: "International fare cap", value: "₹1,10,000 · within" },
      { ok: true, label: "Advance purchase", value: "21 days · met" },
      { ok: true, label: "Preferred airline", value: "IndiGo · preferred" },
    ],
    audit: [
      { text: "Request created from search", sub: "Today 08:40 · Ananya Kapoor" },
      { text: "L1 approved", sub: "Today 09:55 · Meera Iyer" },
    ],
  },
  {
    id: "REQ-2053", initials: "VM", tone: "green", name: "Vikram Mehta", role: "Engineering Manager · Engineering · CC-ENG-01", dept: "Engineering · Nexora",
    amount: "₹2,46,000", pax: 4, kind: "flight", trip: "BLR → BKK · 20–24 Dec", flag: "Group · 4 pax", flagTone: "amber", sla: "1d",
    facts: [
      ["Flight", "Thai TG-326", "BLR 00:45 → BKK 06:25"],
      ["Dates", "20 – 24 Dec 2026", "4 nights · Group"],
      ["Fare", "₹41,500 × 4", "Group fare held"],
      ["Total", "₹2,46,000", "Flight + hotel"],
    ],
    checks: [
      { ok: true, label: "Group booking rule", value: "> ₹1L · L2 needed" },
      { ok: false, label: "Red-eye departure", value: "00:45 · needs L2" },
    ],
    audit: [{ text: "Group request created", sub: "Yesterday 17:20 · Vikram Mehta" }],
  },
  {
    id: "REQ-2055", initials: "NS", tone: "amber", name: "Neha Singh", role: "Finance Analyst · Finance · CC-FIN-06", dept: "Finance · Nexora",
    amount: "₹38,900", pax: 2, kind: "hotel", trip: "Hotel · Taj Lands End, 2N", flag: "Above hotel cap", flagTone: "red", sla: "SLA breached", slaBreached: true,
    facts: [
      ["Hotel", "Taj Lands End", "Mumbai · Deluxe sea view"],
      ["Dates", "16 – 18 Dec 2026", "2 nights"],
      ["Rate", "₹19,450 / night", "Cap ₹9,000 · +₹10,450"],
      ["Total", "₹38,900", "2 rooms"],
    ],
    exception: { text: "Nightly rate is more than double the ₹9,000 hotel cap.", reason: "Auditor meeting at the hotel venue." },
    checks: [
      { ok: false, label: "Hotel cap / night", value: "₹9,000 · exceeded" },
      { ok: true, label: "Advance purchase", value: "8 days · met" },
    ],
    audit: [{ text: "Request created", sub: "Yesterday 11:02 · Neha Singh" }],
  },
];

type Decision = "approved" | "rejected" | "changes";

export function ApprovalDesk() {
  const [tab, setTab] = useState(0);
  const [sel, setSel] = useState(0);
  const [remarks, setRemarks] = useState<Record<string, string>>({ "REQ-2048": "Approved — client-driven schedule." });
  const [decided, setDecided] = useState<Record<string, Decision>>({});
  const detail = useRef<HTMLDivElement>(null);
  const r = requests[sel];
  const d = decided[r.id];
  const needsRemark = !!r.exception;
  const remark = remarks[r.id] ?? "";

  useGSAP(
    () => {
      gsap.from("[data-part]", { y: 10, autoAlpha: 0, duration: 0.35, stagger: 0.05, ease: "power2.out" });
    },
    { scope: detail, dependencies: [sel], revertOnUpdate: true },
  );

  const decide = (x: Decision) => {
    setDecided((s) => ({ ...s, [r.id]: x }));
    const next = requests.findIndex((q, i) => i > sel && !decided[q.id]);
    if (x !== "changes" && next !== -1) setTimeout(() => setSel(next), 900);
  };

  const pending = requests.filter((q) => !decided[q.id]).length;

  return (
    <>
      <PageHeader
        crumbs={<>Corporate <span>/</span> Approvals</>}
        title="Approval Requests"
        subtitle="Policy-driven approval hierarchy with full audit trail"
        actions={
          <Segmented
            value={tab}
            onChange={setTab}
            items={[
              { label: "Pending", count: pending },
              { label: "Approved", count: 28 + Object.values(decided).filter((x) => x === "approved").length },
              { label: "Rejected", count: 3 + Object.values(decided).filter((x) => x === "rejected").length },
              { label: "Escalated", count: 1 },
            ]}
          />
        }
      />

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-[420px_1fr]">
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[15px] font-semibold">Awaiting your decision</h2>
            <button className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-[12.5px] font-medium hover:border-ink/25">
              <Filter className="size-3.5" /> Filter
            </button>
          </div>
          <ul className="space-y-3">
            {requests.map((q, i) => {
              const done = decided[q.id];
              return (
                <li key={q.id} data-reveal>
                  <button
                    onClick={() => setSel(i)}
                    className={cn(
                      "w-full rounded-2xl border bg-surface p-4 text-left transition-all",
                      i === sel
                        ? "border-brand shadow-[0_0_0_1px_var(--color-brand),0_16px_32px_-22px_rgba(227,38,46,0.7)]"
                        : "border-line hover:border-ink/20",
                      done && "opacity-60",
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <Avatar initials={q.initials} tone={q.tone} className="size-10 text-[12px]" />
                      <div className="min-w-0 flex-1 leading-tight">
                        <div className="text-[15px] font-semibold">{q.name}</div>
                        <div className="text-[12px] leading-snug text-muted">
                          {q.dept} · {q.id}
                        </div>
                      </div>
                      <div className="text-right leading-tight">
                        <div className="text-[16px] font-bold tabular">{q.amount}</div>
                        <div className="text-[11.5px] text-faint">{q.pax} travellers</div>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-2 text-[13px]">
                      {q.kind === "flight" ? <Plane className="size-4 text-muted" /> : <Building2 className="size-4 text-muted" />}
                      <span className="flex-1">{q.trip}</span>
                      {done ? (
                        <Pill tone={done === "approved" ? "green" : done === "rejected" ? "red" : "amber"}>
                          {done === "approved" ? "Approved" : done === "rejected" ? "Rejected" : "Change requested"}
                        </Pill>
                      ) : (
                        <Pill tone={q.flagTone}>{q.flag}</Pill>
                      )}
                    </div>
                    <div className={cn("mt-2 flex items-center gap-1.5 text-[12px]", q.slaBreached ? "font-medium text-danger" : "text-muted")}>
                      <Clock className="size-3.5" /> {q.slaBreached ? q.sla : `${q.sla} left`}
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div ref={detail} data-reveal className="rounded-2xl border border-line bg-surface p-6 xl:sticky xl:top-[84px] xl:self-start">
          <div data-part className="flex flex-wrap items-start gap-4">
            <Avatar initials={r.initials} tone={r.tone} className="size-12 text-[14px]" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-[22px] font-bold tracking-[-0.02em]">{r.name}</h2>
                <Pill tone={r.flagTone}>{r.flag}</Pill>
              </div>
              <div className="text-[13px] text-muted">
                {r.role} · {r.id}
              </div>
            </div>
            <div className={cn("rounded-xl px-3.5 py-2 text-right leading-tight", r.slaBreached ? "bg-danger/10" : "bg-warn/12")}>
              <div className={cn("text-[14px] font-semibold", r.slaBreached ? "text-danger" : "text-[#d98200]")}>
                {r.slaBreached ? "SLA breached" : `SLA · ${r.sla}`}
              </div>
              <div className="text-[11.5px] text-muted">Auto-escalates to L2</div>
            </div>
          </div>

          <div data-part className="mt-5 grid grid-cols-2 gap-4 rounded-xl bg-subtle px-5 py-4 md:grid-cols-4">
            {r.facts.map(([k, v, s]) => (
              <div key={k} className="leading-tight">
                <div className="text-[11px] font-semibold tracking-[0.08em] text-muted uppercase">{k}</div>
                <div className="mt-1.5 text-[15.5px] font-bold">{v}</div>
                <div className="mt-1 text-[12px] text-muted">{s}</div>
              </div>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-[1fr_280px]">
            <div className="space-y-4">
              {r.exception && (
                <div data-part className="rounded-xl border border-brand/25 bg-brand/[0.06] p-4">
                  <div className="flex items-center gap-2 text-[15px] font-semibold text-brand">
                    <TriangleAlert className="size-4.5" /> Policy exception
                  </div>
                  <p className="mt-2 text-[13px] leading-relaxed">{r.exception.text}</p>
                  <div className="mt-3 rounded-lg bg-surface px-3.5 py-2.5 text-[13px]">Traveller reason: “{r.exception.reason}”</div>
                </div>
              )}
              <div data-part className="rounded-xl bg-subtle p-4">
                <div className="text-[11px] font-semibold tracking-[0.08em] text-muted uppercase">Policy check · v3</div>
                <ul className="mt-3 space-y-2.5">
                  {r.checks.map((c) => (
                    <li key={c.label} className="flex items-center gap-2 text-[13px]">
                      {c.ok ? <CircleCheck className="size-4 text-ok" /> : <TriangleAlert className="size-4 text-danger" />}
                      <span className="flex-1">{c.label}</span>
                      <b>{c.value}</b>
                    </li>
                  ))}
                </ul>
              </div>
              <div data-part>
                <div className="text-[11px] font-semibold tracking-[0.08em] text-muted uppercase">Audit trail</div>
                <ul className="mt-3 space-y-3">
                  {r.audit.map((a) => (
                    <li key={a.text} className="flex gap-3">
                      <span className="mt-1.5 size-2 shrink-0 rounded-full bg-brand" />
                      <div className="leading-tight">
                        <div className="text-[13.5px] font-medium">{a.text}</div>
                        <div className="mt-0.5 text-[11.5px] text-faint">{a.sub}</div>
                      </div>
                    </li>
                  ))}
                  {d && (
                    <li className="flex gap-3">
                      <span className="mt-1.5 size-2 shrink-0 rounded-full bg-ok" />
                      <div className="leading-tight">
                        <div className="text-[13.5px] font-medium">
                          L2 {d === "approved" ? "approved" : d === "rejected" ? "rejected" : "requested a change"}
                          {remark && ` · “${remark}”`}
                        </div>
                        <div className="mt-0.5 text-[11.5px] text-faint">Just now · Rahul Shah</div>
                      </div>
                    </li>
                  )}
                </ul>
              </div>
            </div>

            <div data-part className="flex flex-col rounded-xl border border-line p-4">
              <div className="text-[15px] font-semibold">Approval hierarchy</div>
              <div className="mt-1 text-[11.5px] text-brand">Rule: Amount &gt; ₹50,000 or exception → L1 + L2</div>
              <ol className="relative mt-4 space-y-5">
                <span className="absolute bottom-3 left-[11px] top-3 w-0.5 bg-line" aria-hidden />
                {[
                  { t: "Submitted", s: r.name, x: "09:12", state: "done" },
                  { t: "L1 · Reporting Manager", s: "Priya Nair", x: "Approved 10:03", state: "done" },
                  {
                    t: "L2 · Department Head",
                    s: "You · Rahul Shah",
                    x: d ? (d === "approved" ? "Approved just now" : d === "rejected" ? "Rejected just now" : "Change requested") : "Awaiting decision",
                    state: d === "approved" ? "done" : d ? "fail" : "now",
                  },
                  { t: "Travel Desk · Ticketing", s: "Arika Ops", x: "After approval", state: d === "approved" ? "now" : "todo" },
                ].map((s) => (
                  <li key={s.t} className="relative flex gap-3">
                    <span
                      className={cn(
                        "relative z-10 grid size-6 shrink-0 place-items-center rounded-full ring-4 ring-surface",
                        s.state === "done" && "bg-ok text-white",
                        s.state === "now" && "border-2 border-brand bg-surface",
                        s.state === "fail" && "bg-brand text-white",
                        s.state === "todo" && "border border-line bg-subtle",
                      )}
                    >
                      {s.state === "done" && <Check className="size-3.5" strokeWidth={3} />}
                      {s.state === "now" && <span className="size-2.5 rounded-full bg-brand" />}
                      {s.state === "fail" && <X className="size-3.5" strokeWidth={3} />}
                    </span>
                    <div className="leading-tight">
                      <div className={cn("text-[14px] font-semibold", s.state === "todo" && "text-muted")}>{s.t}</div>
                      <div className="text-[12px] text-muted">{s.s}</div>
                      <div className={cn("text-[11.5px]", s.state === "done" ? "text-ok" : s.state === "now" || s.state === "fail" ? "text-brand" : "text-faint")}>{s.x}</div>
                    </div>
                  </li>
                ))}
              </ol>
              <label className="mt-auto block pt-5">
                <span className="text-[11px] font-semibold tracking-[0.06em] text-muted uppercase">
                  Remarks {needsRemark && "(required for exception)"}
                </span>
                <textarea
                  value={remark}
                  onChange={(e) => setRemarks((m) => ({ ...m, [r.id]: e.target.value }))}
                  disabled={!!d}
                  rows={2}
                  placeholder="Add a note for the audit trail…"
                  className="mt-1.5 w-full resize-none rounded-lg bg-subtle px-3 py-2 text-[13px] outline-none focus:ring-2 focus:ring-brand/30"
                />
              </label>
            </div>
          </div>

          <div data-part className="mt-5 flex flex-wrap items-center justify-end gap-3 border-t border-line pt-5">
            {d ? (
              <>
                <span className={cn("mr-auto text-[14px] font-semibold", d === "approved" ? "text-ok" : d === "rejected" ? "text-danger" : "text-[#d98200]")}>
                  {d === "approved" ? "Exception approved · sent to travel desk" : d === "rejected" ? "Request rejected · traveller notified" : "Change requested from traveller"}
                </span>
                <Button
                  variant="outline"
                  icon={Undo2}
                  onClick={() =>
                    setDecided((s) => {
                      const n = { ...s };
                      delete n[r.id];
                      return n;
                    })
                  }
                >
                  Undo
                </Button>
              </>
            ) : (
              <>
                {needsRemark && !remark.trim() && (
                  <span className="mr-auto text-[12.5px] text-brand">Add a remark to approve this exception</span>
                )}
                <Button variant="danger" icon={X} onClick={() => decide("rejected")}>
                  Reject
                </Button>
                <Button variant="outline" onClick={() => decide("changes")}>
                  Request change
                </Button>
                <Button variant="success" icon={Check} disabled={needsRemark && !remark.trim()} onClick={() => decide("approved")} className="disabled:opacity-50">
                  {r.exception ? "Approve exception" : "Approve"}
                </Button>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
