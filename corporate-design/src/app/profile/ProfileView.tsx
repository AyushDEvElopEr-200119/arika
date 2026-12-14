"use client";

import { useState } from "react";
import {
  BadgeCheck,
  Check,
  Clock,
  FileText,
  Layers,
  Mail,
  MapPin,
  PenLine,
  Phone,
  Plane,
  ShieldCheck,
  SlidersHorizontal,
  Upload,
  UserRound,
} from "lucide-react";
import { Avatar, Button, Card, CardHeader, PageHeader, Pill } from "@/components/ui";
import { cn } from "@/lib/cn";

type Details = { name: string; email: string; phone: string; office: string; employeeId: string; manager: string };

const initial: Details = {
  name: "Rahul Shah",
  email: "rahul.shah@nexora.example",
  phone: "+91 98200 41120",
  office: "Mumbai · Bandra Kurla Complex",
  employeeId: "EMP-0218",
  manager: "Vikram Rao (Head of Sales)",
};

const fields: { key: keyof Details; label: string; icon: typeof Mail; locked?: boolean }[] = [
  { key: "name", label: "Full name", icon: UserRound },
  { key: "email", label: "Work email", icon: Mail, locked: true },
  { key: "phone", label: "Mobile", icon: Phone },
  { key: "office", label: "Base office", icon: MapPin },
  { key: "employeeId", label: "Employee ID", icon: BadgeCheck, locked: true },
  { key: "manager", label: "Reports to", icon: Layers, locked: true },
];

const prefs: { label: string; options: string[] }[] = [
  { label: "Seat", options: ["Aisle", "Window", "No preference"] },
  { label: "Meal", options: ["Vegetarian", "Non-vegetarian", "Jain", "Vegan"] },
  { label: "Preferred airline", options: ["IndiGo", "Akasa Air", "Air India", "Vistara"] },
  { label: "Hotel chain", options: ["Marriott Bonvoy", "Taj / IHCL", "Hyatt", "Any in policy"] },
];

const documents = [
  { label: "Passport", sub: "Z•••••918 · valid till Aug 2032", status: "Verified", tone: "green" as const },
  { label: "PAN card", sub: "For GST invoices", status: "Verified", tone: "green" as const },
  { label: "US B1/B2 visa", sub: "Expires 14 Mar 2027", status: "Expiring", tone: "amber" as const },
];

const activity = [
  { text: "Approved REQ-2048 · Rahul Sharma (exception)", time: "Today 10:41" },
  { text: "Published travel policy v3", time: "1 Dec 2026" },
  { text: "Added cost centre CC-FIN-06 · Finance", time: "22 Nov 2026" },
  { text: "Invited 18 travellers from HRMS import", time: "18 Nov 2026" },
];

export function ProfileView() {
  const [details, setDetails] = useState(initial);
  const [draft, setDraft] = useState(initial);
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [choice, setChoice] = useState<Record<string, string>>({
    Seat: "Aisle",
    Meal: "Vegetarian",
    "Preferred airline": "IndiGo",
    "Hotel chain": "Marriott Bonvoy",
  });

  const save = () => {
    setDetails(draft);
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const initials = details.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <>
      <PageHeader
        crumbs={<>Account <span>/</span> My profile</>}
        title="My profile"
        subtitle="How you appear to travellers, approvers and the Arika travel desk"
        actions={
          editing ? (
            <>
              <Button
                variant="outline"
                onClick={() => {
                  setDraft(details);
                  setEditing(false);
                }}
              >
                Cancel
              </Button>
              <Button icon={Check} onClick={save}>
                Save changes
              </Button>
            </>
          ) : (
            <Button variant="outline" icon={PenLine} onClick={() => setEditing(true)}>
              Edit profile
            </Button>
          )
        }
      />

      {saved && (
        <div className="mb-4 flex items-center gap-2 rounded-xl bg-ok/10 px-4 py-2.5 text-[13.5px] font-medium text-ok">
          <Check className="size-4" /> Profile updated
        </div>
      )}

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-[320px_1fr]">
        {/* identity card */}
        <div className="space-y-5">
          <div data-reveal className="overflow-hidden rounded-2xl border border-line bg-surface">
            <div className="relative h-24 bg-gradient-to-br from-side to-side-2">
              <span className="absolute -right-10 -top-10 size-40 rounded-full bg-brand/30 blur-2xl" />
            </div>
            <div className="-mt-10 px-5 pb-5 text-center">
              <div className="relative mx-auto w-fit">
                <Avatar initials={initials} tone="red" className="size-20 text-[22px] ring-4 ring-surface" />
                <button
                  aria-label="Change photo"
                  className="absolute bottom-0 right-0 grid size-7 place-items-center rounded-full bg-night text-white ring-2 ring-surface"
                >
                  <Upload className="size-3.5" />
                </button>
              </div>
              <div className="mt-3 text-[19px] font-bold">{details.name}</div>
              <div className="text-[13px] text-muted">Travel Admin · Nexora Technologies</div>
              <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                <Pill tone="red">Travel Admin</Pill>
                <Pill tone="violet">L1 approver</Pill>
                <Pill tone="green">Finance viewer</Pill>
              </div>
            </div>
            <div className="grid grid-cols-3 border-t border-line text-center">
              {[
                ["146", "Approved"],
                ["2.1h", "Avg decision"],
                ["9", "Cost centres"],
              ].map(([v, l]) => (
                <div key={l} className="border-r border-line px-2 py-3 last:border-r-0">
                  <div data-num className="text-[18px] font-bold tabular">{v}</div>
                  <div className="text-[11px] text-muted">{l}</div>
                </div>
              ))}
            </div>
          </div>

          <Card>
            <CardHeader icon={ShieldCheck} title="Access & permissions" />
            <ul className="space-y-2.5 text-[13px]">
              {[
                ["Approve trips", "All cost centres"],
                ["Edit travel policy", "Yes · publishes need CFO"],
                ["Invoices & payments", "View · pay up to ₹25L"],
                ["Manage travellers", "Add, edit, deactivate"],
              ].map(([k, v]) => (
                <li key={k} className="flex justify-between gap-3">
                  <span className="text-muted">{k}</span>
                  <span className="text-right font-medium">{v}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="min-w-0 space-y-5">
          <Card>
            <CardHeader icon={UserRound} title="Personal details" />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {fields.map((f) => (
                <label key={f.key} className="block">
                  <span className="text-[12px] font-semibold tracking-[0.04em] text-muted">{f.label}</span>
                  <div
                    className={cn(
                      "mt-1.5 flex h-11 items-center gap-2.5 rounded-xl border px-3.5 transition-colors",
                      editing && !f.locked ? "border-ink/20 bg-surface focus-within:border-brand" : "border-line bg-subtle",
                    )}
                  >
                    <f.icon className="size-4 shrink-0 text-faint" />
                    <input
                      value={editing ? draft[f.key] : details[f.key]}
                      onChange={(e) => setDraft((d) => ({ ...d, [f.key]: e.target.value }))}
                      readOnly={!editing || f.locked}
                      className="w-full bg-transparent text-[14px] outline-none"
                    />
                    {f.locked && editing && <span className="text-[11px] text-faint whitespace-nowrap">from HRMS</span>}
                  </div>
                </label>
              ))}
            </div>
          </Card>

          <Card>
            <CardHeader icon={SlidersHorizontal} title="Travel preferences" />
            <div className="space-y-4">
              {prefs.map((p) => (
                <div key={p.label} className="flex flex-wrap items-center gap-3">
                  <span className="w-[140px] text-[13px] text-muted">{p.label}</span>
                  <div className="flex flex-wrap gap-2">
                    {p.options.map((o) => (
                      <button
                        key={o}
                        onClick={() => setChoice((c) => ({ ...c, [p.label]: o }))}
                        className={cn(
                          "h-8 rounded-lg border px-3 text-[13px] font-medium transition-colors",
                          choice[p.label] === o ? "border-brand bg-brand/[0.08] text-brand" : "border-line hover:border-ink/25",
                        )}
                      >
                        {o}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Card>
              <CardHeader icon={FileText} title="Travel documents" />
              <ul className="space-y-2.5">
                {documents.map((d) => (
                  <li key={d.label} className="flex items-center gap-3 rounded-xl bg-subtle px-3.5 py-2.5">
                    <Plane className="size-4 text-muted" />
                    <div className="min-w-0 flex-1 leading-tight">
                      <div className="text-[13.5px] font-semibold">{d.label}</div>
                      <div className="truncate text-[11.5px] text-muted">{d.sub}</div>
                    </div>
                    <Pill tone={d.tone}>{d.status}</Pill>
                  </li>
                ))}
              </ul>
            </Card>
            <Card>
              <CardHeader icon={Clock} title="Recent activity" />
              <ul className="space-y-3">
                {activity.map((a) => (
                  <li key={a.text} className="flex gap-3">
                    <span className="mt-1.5 size-2 shrink-0 rounded-full bg-brand" />
                    <div className="leading-tight">
                      <div className="text-[13px] font-medium">{a.text}</div>
                      <div className="mt-0.5 text-[11.5px] text-faint">{a.time}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
          </section>
        </div>
      </section>
    </>
  );
}
