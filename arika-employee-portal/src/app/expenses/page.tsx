import type { Metadata } from "next";
import { CircleCheck, Clock, ReceiptText, Wallet, type LucideIcon } from "lucide-react";
import { Page } from "@/components/motion/Page";
import { Button, Card, CardHeader, IconTile, LinkAction, PageHeader, Pill } from "@/components/ui";
import type { Tone } from "@/lib/tones";
import { ExpenseReport, ReceiptDrop } from "./ExpenseReport";

export const metadata: Metadata = { title: "Expenses" };

const stats: { icon: LucideIcon; tone: Tone; label: string; value: string; sub: string }[] = [
  { icon: ReceiptText, tone: "red", label: "To submit", value: "₹12,480", sub: "4 receipts" },
  { icon: Clock, tone: "amber", label: "In review", value: "₹8,200", sub: "Finance · 2 days" },
  { icon: CircleCheck, tone: "green", label: "Reimbursed · FY", value: "₹1.42L", sub: "18 reports" },
  { icon: Wallet, tone: "violet", label: "Per-diem left · Dubai", value: "₹3,000", sub: "of ₹9,000" },
];

const reimbursements: { id: string; sub: string; amount: string; status: string; tone: Tone }[] = [
  { id: "EXP-0402 · Hyderabad", sub: "Finance · since 9 Dec", amount: "₹8,200", status: "In review", tone: "amber" },
  { id: "EXP-0391 · Chennai", sub: "Credited 2 Dec · HDFC ••21", amount: "₹5,640", status: "Paid", tone: "green" },
  { id: "EXP-0377 · Kolkata", sub: "Credited 18 Nov", amount: "₹11,900", status: "Paid", tone: "green" },
];

export default function ExpensesPage() {
  return (
    <Page>
      <PageHeader
        crumbs={<>Employee <span>/</span> Expenses</>}
        title="Expenses"
        subtitle="Receipts are matched to your trip and checked against policy"
        actions={
          <>
            <Button variant="outline">Upload receipt</Button>
            <Button arrow>New report</Button>
          </>
        }
      />
      <section className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} className="px-5 py-5">
            <div className="flex items-center gap-3">
              <IconTile icon={s.icon} tone={s.tone} />
              <span className="text-[13.5px] text-muted">{s.label}</span>
            </div>
            <div className="mt-4 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              <span data-num className="text-[26px] leading-none font-bold tabular">{s.value}</span>
              <span className="text-[12px] text-muted">{s.sub}</span>
            </div>
          </Card>
        ))}
      </section>

      <section className="mt-5 grid grid-cols-1 gap-5 wide:grid-cols-[1fr_330px]">
        <ExpenseReport />
        <div className="space-y-5">
          <ReceiptDrop />
          <Card>
            <CardHeader icon={Wallet} title="Reimbursements" action={<LinkAction>All</LinkAction>} />
            <ul className="space-y-2.5">
              {reimbursements.map((r) => (
                <li key={r.id} className="rounded-xl bg-subtle px-3.5 py-3">
                  <div className="flex justify-between text-[14px] font-semibold">
                    <span>{r.id}</span>
                    <span className="tabular">{r.amount}</span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-[12px] text-muted">
                    <span>{r.sub}</span>
                    <Pill tone={r.tone}>{r.status}</Pill>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>
    </Page>
  );
}
