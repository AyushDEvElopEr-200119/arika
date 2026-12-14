"use client";

import { useState } from "react";
import { ArrowRight, Check, CreditCard, Download, FileText, IndianRupee, Lock } from "lucide-react";
import { Card, CardHeader, LinkAction, Pill, th, td } from "@/components/ui";
import { Segmented } from "@/components/Segmented";
import { cn } from "@/lib/cn";
import type { Tone } from "@/lib/tones";

type Status = "Due soon" | "Overdue" | "Paid" | "Adjusted";
type Inv = { id: string; sub: string; bookings: number; gst: string; amount: string; lakhs: number; due: string; status: Status };

const invoices: Inv[] = [
  { id: "INV-2026-1184", sub: "1–30 Nov · Flights + hotels", bookings: 64, gst: "₹1.2L", amount: "₹8.4L", lakhs: 8.4, due: "18 Dec", status: "Due soon" },
  { id: "INV-2026-1090", sub: "Amendments · Nov", bookings: 11, gst: "₹0.3L", amount: "₹2.3L", lakhs: 2.3, due: "7 Dec", status: "Overdue" },
  { id: "INV-2026-1121", sub: "16–31 Oct", bookings: 48, gst: "₹0.9L", amount: "₹6.1L", lakhs: 6.1, due: "2 Dec", status: "Paid" },
  { id: "INV-2026-1044", sub: "1–15 Oct", bookings: 52, gst: "₹1.0L", amount: "₹6.8L", lakhs: 6.8, due: "16 Nov", status: "Paid" },
  { id: "CN-2026-0081", sub: "Credit note · refunds", bookings: 6, gst: "−₹0.1L", amount: "−₹0.7L", lakhs: -0.7, due: "—", status: "Adjusted" },
];

const tone: Record<Status, Tone> = { "Due soon": "amber", Overdue: "red", Paid: "green", Adjusted: "slate" };
const tabs: { label: string; count: number; test: (i: Inv) => boolean }[] = [
  { label: "All", count: 46, test: () => true },
  { label: "Due", count: 2, test: (i) => i.status === "Due soon" || i.status === "Overdue" },
  { label: "Overdue", count: 1, test: (i) => i.status === "Overdue" },
  { label: "Paid", count: 43, test: (i) => i.status === "Paid" },
];

const payments = [
  ["PAY-88142 · INV-1121", "Razorpay · NEFT", "2 Dec", "₹6.1L"],
  ["PAY-87710 · INV-1044", "Razorpay · UPI", "14 Nov", "₹6.8L"],
  ["PAY-87302 · INV-0988", "Corporate card ••4410", "29 Oct", "₹5.2L"],
];

export function InvoiceLedger() {
  const [tab, setTab] = useState(0);
  const [picked, setPicked] = useState<Set<string>>(new Set(["INV-2026-1184", "INV-2026-1090"]));
  const [paid, setPaid] = useState(false);
  const rows = invoices.filter(tabs[tab].test);
  const payable = invoices.filter((i) => picked.has(i.id));
  const total = payable.reduce((a, i) => a + i.lakhs, 0);

  const toggle = (id: string) =>
    setPicked((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  return (
    <section className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-[1fr_330px]">
      <Card className="min-w-0 p-4">
        <Segmented value={tab} onChange={setTab} items={tabs.map((t) => ({ label: t.label, count: t.count }))} />
        <div className="mt-3 overflow-x-auto rounded-xl border border-line">
          <table className="w-full min-w-[700px]">
            <thead className="bg-subtle">
              <tr>
                <th className={cn(th, "pl-4")}>Invoice</th>
                <th className={cn(th, "text-right")}>Bookings</th>
                <th className={cn(th, "text-right")}>GST</th>
                <th className={cn(th, "text-right")}>Amount</th>
                <th className={th}>Due</th>
                <th className={cn(th, "text-right")}>Status</th>
                <th className={cn(th, "pr-4")} />
              </tr>
            </thead>
            <tbody>
              {rows.map((i) => {
                const outstanding = i.status === "Due soon" || i.status === "Overdue";
                const settled = paid && outstanding && picked.has(i.id);
                const payableRow = outstanding && !paid;
                const on = picked.has(i.id) && payableRow;
                return (
                  <tr key={i.id} className={cn("border-t border-line transition-colors", on ? "bg-brand/[0.04]" : "hover:bg-subtle")}>
                    <td className={cn(td, "pl-4")}>
                      <div className="flex items-center gap-3">
                        {payableRow ? (
                          <button
                            role="checkbox"
                            aria-checked={on}
                            aria-label={`Select ${i.id}`}
                            onClick={() => toggle(i.id)}
                            className={cn(
                              "grid size-[18px] shrink-0 place-items-center rounded-[5px] border transition-colors",
                              on ? "border-brand bg-brand text-white" : "border-line bg-surface",
                            )}
                          >
                            {on && <Check className="size-3" strokeWidth={3.4} />}
                          </button>
                        ) : (
                          <span className="grid size-[18px] shrink-0 place-items-center text-faint">
                            <FileText className="size-4" />
                          </span>
                        )}
                        <div className="leading-tight">
                          <div className="font-semibold">{i.id}</div>
                          <div className="text-[11.5px] text-faint">{i.sub}</div>
                        </div>
                      </div>
                    </td>
                    <td className={cn(td, "text-right tabular")}>{i.bookings}</td>
                    <td className={cn(td, "text-right tabular")}>{i.gst}</td>
                    <td className={cn(td, "text-right font-semibold tabular")}>{i.amount}</td>
                    <td className={cn(td, i.status === "Overdue" && !settled && "text-brand")}>{i.due}</td>
                    <td className={cn(td, "text-right")}>
                      <Pill tone={settled ? "green" : tone[i.status]}>
                        {settled ? "Paid" : i.status}
                      </Pill>
                    </td>
                    <td className={cn(td, "pr-4 text-right")}>
                      <button aria-label={`Download ${i.id}`} className="grid size-8 place-items-center rounded-lg bg-subtle text-muted transition-colors hover:bg-track hover:text-ink">
                        <Download className="size-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <h3 className="mt-5 text-[14px] font-semibold">Recent payments</h3>
        <div className="mt-3 overflow-x-auto rounded-xl border border-line">
          <table className="w-full min-w-[560px]">
            <thead className="bg-subtle">
              <tr>
                <th className={cn(th, "pl-4")}>Payment</th>
                <th className={th}>Method</th>
                <th className={th}>Date</th>
                <th className={cn(th, "pr-4 text-right")}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {paid && (
                <tr className="border-t border-line bg-ok/[0.05]">
                  <td className={cn(td, "pl-4 font-semibold")}>PAY-88290 · {payable.map((p) => p.id.replace("2026-", "")).join(", ")}</td>
                  <td className={td}>Razorpay · UPI</td>
                  <td className={td}>Today</td>
                  <td className={cn(td, "pr-4 text-right tabular")}>₹{total.toFixed(1)}L</td>
                </tr>
              )}
              {payments.map((p) => (
                <tr key={p[0]} className="border-t border-line">
                  <td className={cn(td, "pl-4 font-semibold")}>{p[0]}</td>
                  <td className={td}>{p[1]}</td>
                  <td className={td}>{p[2]}</td>
                  <td className={cn(td, "pr-4 text-right tabular")}>{p[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="space-y-5">
        <section data-reveal className="rounded-2xl bg-gradient-to-br from-side to-side-2 p-5 text-white">
          <h2 className="flex items-center gap-2.5 text-[17px] font-semibold">
            <CreditCard className="size-5" /> Credit line
          </h2>
          <div className="mt-3 flex items-baseline gap-2">
            <span data-num className="text-[30px] font-bold tabular">{paid ? `₹${(16 + total).toFixed(1)}L` : "₹16L"}</span>
            <span className="text-[12.5px] text-white/65">available of ₹50L</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/15">
            <div
              data-grow-x
              className="h-full rounded-full bg-gradient-to-r from-brand to-warn transition-[width] duration-700"
              style={{ width: `${paid ? 68 - total * 2 : 68}%` }}
            />
          </div>
          <p className="mt-3 text-[12px] text-white/65">New bookings pause at 100% unless Arika Finance extends the limit.</p>
        </section>

        <Card>
          <CardHeader icon={IndianRupee} title="Pay outstanding" />
          <div className="rounded-xl bg-subtle px-4 py-3">
            <div className="text-[12.5px] text-muted">
              {paid ? "Payment received" : `${payable.length} invoice${payable.length === 1 ? "" : "s"} selected`}
            </div>
            <div className="mt-0.5 text-[24px] font-bold tabular">₹{total.toFixed(1)}L</div>
          </div>
          <button
            disabled={paid || payable.length === 0}
            onClick={() => setPaid(true)}
            className={cn(
              "mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl text-[14px] font-semibold text-white transition-colors",
              paid ? "bg-ok" : "bg-brand hover:bg-brand-600 disabled:opacity-50",
            )}
          >
            {paid ? (
              <>
                <Check className="size-4" /> Paid via Razorpay
              </>
            ) : (
              <>
                Pay via Razorpay <ArrowRight className="size-4" />
              </>
            )}
          </button>
          <p className="mt-2 flex items-center gap-1.5 text-[11.5px] text-muted">
            <Lock className="size-3.5" /> UPI · NEFT · net banking · corporate card
          </p>
          {paid && (
            <button onClick={() => setPaid(false)} className="mt-2 text-[12px] font-semibold text-muted hover:text-ink">
              Reset demo payment
            </button>
          )}
        </Card>

        <Card>
          <CardHeader icon={FileText} title="GST summary · FY" action={<LinkAction>GSTR-2B</LinkAction>} />
          <dl className="space-y-2.5 text-[13px]">
            {[
              ["Taxable value", "₹4.18 Cr"],
              ["IGST", "₹38.4L"],
              ["CGST + SGST", "₹12.6L"],
              ["Input credit claimed", "96%"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between">
                <dt className="text-muted">{k}</dt>
                <dd className="font-semibold tabular">{v}</dd>
              </div>
            ))}
          </dl>
        </Card>
      </div>
    </section>
  );
}
