"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ArrowRight, Check, Download, FileText, Plus, TriangleAlert } from "lucide-react";
import { Button, Card, CardHeader, Pill, th, td } from "@/components/ui";
import { cn } from "@/lib/cn";

const lines = [
  { name: "Cab · Delhi airport", cat: "Local travel", receipt: "Uploaded · Uber", policy: { label: "OK", tone: "green" as const }, amount: "₹1,240" },
  { name: "Client dinner · Indian Accent", cat: "Meals", receipt: "Uploaded · GST bill", policy: { label: "Over by ₹1,800", tone: "red" as const }, amount: "₹6,800" },
  { name: "Hotel incidentals", cat: "Lodging", receipt: "Uploaded · folio", policy: { label: "OK", tone: "green" as const }, amount: "₹2,940" },
  { name: "Metro & local", cat: "Local travel", receipt: "Missing", policy: { label: "Needs receipt", tone: "amber" as const }, amount: "₹1,500" },
];

export function ExpenseReport() {
  const [state, setState] = useState<"draft" | "saved" | "submitted">("draft");
  const blocked = lines.some((l) => l.policy.tone !== "green");

  return (
    <Card className="min-w-0">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="text-[11.5px] font-semibold tracking-[0.08em] text-muted uppercase">
            EXP-0418 · {state === "submitted" ? "Submitted" : "Draft"}
          </div>
          <h2 className="mt-1 text-[18px] font-semibold">Delhi · sales review · 9 Dec</h2>
        </div>
        <Pill tone="red">Linked to BK-24311</Pill>
      </div>

      <div className="mt-4 overflow-x-auto rounded-xl border border-line">
        <table className="w-full min-w-[520px]">
          <thead className="bg-subtle">
            <tr>
              <th className={cn(th, "pl-4")}>Expense</th>
              <th className={cn(th, "hidden lg:table-cell")}>Category</th>
              <th className={th}>Receipt</th>
              <th className={th}>Policy</th>
              <th className={cn(th, "pr-4 text-right")}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {lines.map((l) => (
              <tr key={l.name} className="border-t border-line">
                <td className={cn(td, "pl-4 font-semibold")}>{l.name}</td>
                <td className={cn(td, "hidden lg:table-cell")}>{l.cat}</td>
                <td className={cn(td, l.receipt === "Missing" ? "text-[#d98200]" : "text-muted")}>{l.receipt}</td>
                <td className={td}>
                  <Pill tone={l.policy.tone}>{l.policy.label}</Pill>
                </td>
                <td className={cn(td, "pr-4 text-right tabular")}>{l.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center justify-between rounded-xl bg-subtle px-4 py-3.5">
        <span className="text-[14px] text-muted">Total claim</span>
        <span className="text-[22px] font-bold tabular">₹12,480</span>
      </div>

      {blocked && state !== "submitted" && (
        <div className="mt-3 flex items-center gap-2 rounded-xl bg-brand/10 px-4 py-3 text-[13px] text-brand">
          <TriangleAlert className="size-4 shrink-0" />
          Client dinner exceeds the ₹5,000 meal limit — add attendees and a business reason before submitting.
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-end gap-3">
        {state === "saved" && <span className="mr-auto text-[12.5px] text-ok">Draft saved</span>}
        {state === "submitted" ? (
          <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-ok">
            <Check className="size-4" /> Sent to Rahul Shah for approval
          </span>
        ) : (
          <>
            <Button variant="outline" onClick={() => setState("saved")}>Save draft</Button>
            <Button onClick={() => setState("submitted")}>
              Submit to manager <ArrowRight className="size-4" />
            </Button>
          </>
        )}
      </div>
    </Card>
  );
}

export function ReceiptDrop() {
  const [files, setFiles] = useState<string[]>([]);
  const [over, setOver] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const icon = useRef<HTMLSpanElement>(null);

  const add = (list: FileList | null) => {
    if (!list?.length) return;
    setFiles((f) => [...f, ...Array.from(list).map((x) => x.name)]);
    if (icon.current) gsap.fromTo(icon.current, { y: -8 }, { y: 0, duration: 0.5, ease: "bounce.out" });
  };

  return (
    <Card>
      <CardHeader icon={Plus} title="Add a receipt" />
      <button
        onClick={() => input.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          add(e.dataTransfer.files);
        }}
        className={cn(
          "flex w-full flex-col items-center rounded-xl border-2 border-dashed px-4 py-6 text-center transition-colors",
          over ? "border-brand bg-brand/10" : "border-brand/40 bg-brand/[0.04] hover:bg-brand/[0.07]",
        )}
      >
        <span ref={icon} className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-brand to-warn text-white">
          <Download className="size-5" />
        </span>
        <span className="mt-3 text-[14px] font-semibold">Drop photos or PDFs here</span>
        <span className="mt-1 text-[12px] text-muted">PDF, JPG or PNG · up to 10 MB</span>
      </button>
      <input
        ref={input}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png"
        multiple
        className="hidden"
        onChange={(e) => add(e.target.files)}
      />
      {files.length > 0 && (
        <ul className="mt-3 space-y-1.5">
          {files.map((f, i) => (
            <li key={i} className="flex items-center gap-2 rounded-lg bg-subtle px-3 py-2 text-[12.5px]">
              <FileText className="size-4 text-muted" />
              <span className="flex-1 truncate">{f}</span>
              <span className="text-ok">Ready</span>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
