"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ChevronDown, CircleCheck, Filter, RefreshCw } from "lucide-react";
import { Avatar, Card, CardHeader, Pill, th, td } from "@/components/ui";
import { Segmented } from "@/components/Segmented";
import { cn } from "@/lib/cn";
import type { Tone } from "@/lib/tones";

type Status = "Travelling" | "Active" | "Docs missing" | "Invited";
type Person = {
  initials: string;
  tone: Tone;
  name: string;
  emp: string;
  grade: string;
  dept: string;
  approver: string;
  profile: number;
  status: Status;
  role: string;
  seat: string;
  ff: string;
  passport: string;
  trips: string;
};

const people: Person[] = [
  { initials: "PN", tone: "amber", name: "Priya Nair", emp: "EMP-1042 · Sales", grade: "L5", dept: "Sales West", approver: "Rahul Shah", profile: 100, status: "Travelling", role: "Sales Manager · L5 · CC-SALES-04", seat: "Aisle · Veg", ff: "IndiGo 6E ••3341", passport: "Valid · 2031", trips: "22 · ₹6.2L" },
  { initials: "AT", tone: "teal", name: "Aman Tiwari", emp: "EMP-1187 · Sales", grade: "L4", dept: "Sales North", approver: "Rahul Shah", profile: 86, status: "Active", role: "Account Executive · L4 · CC-SALES-04", seat: "Window · Non-veg", ff: "Akasa ••1902", passport: "Valid · 2029", trips: "19 · ₹5.8L" },
  { initials: "KM", tone: "violet", name: "Karan Mehta", emp: "EMP-0921 · Ops", grade: "L6", dept: "Operations", approver: "Vikram Rao", profile: 95, status: "Active", role: "Ops Lead · L6 · CC-OPS-03", seat: "Aisle · Veg", ff: "Air India ••7710", passport: "Valid · 2030", trips: "14 · ₹3.1L" },
  { initials: "NS", tone: "red", name: "Neha Singh", emp: "EMP-1310 · Finance", grade: "L3", dept: "Finance", approver: "Meera Iyer", profile: 58, status: "Docs missing", role: "Finance Analyst · L3 · CC-FIN-06", seat: "—", ff: "—", passport: "Missing", trips: "6 · ₹1.4L" },
  { initials: "VR", tone: "green", name: "Vikram Rao", emp: "EMP-0412 · Leadership", grade: "L8", dept: "Leadership", approver: "CFO", profile: 100, status: "Active", role: "Head of Sales · L8 · CC-LEAD-02", seat: "Aisle · Veg", ff: "Emirates ••0042", passport: "Valid · 2033", trips: "31 · ₹14.6L" },
  { initials: "RK", tone: "slate", name: "Rohit Kapoor", emp: "EMP-1402 · Eng", grade: "L2", dept: "Engineering", approver: "Anil Desai", profile: 32, status: "Invited", role: "Software Engineer · L2 · CC-ENG-01", seat: "—", ff: "—", passport: "Not added", trips: "0 · ₹0" },
];

const statusTone: Record<Status, Tone> = { Travelling: "red", Active: "green", "Docs missing": "amber", Invited: "slate" };
const tabs: { label: string; count: number; test: (p: Person) => boolean }[] = [
  { label: "All", count: 412, test: () => true },
  { label: "Travelling", count: 23, test: (p) => p.status === "Travelling" },
  { label: "Incomplete", count: 49, test: (p) => p.profile < 90 },
  { label: "Inactive", count: 6, test: (p) => p.status === "Invited" },
];

export function TravellerDirectory() {
  const [tab, setTab] = useState(0);
  const [sel, setSel] = useState(people[0].name);
  const [synced, setSynced] = useState("02:00");
  const card = useRef<HTMLDivElement>(null);
  const icon = useRef<SVGSVGElement>(null);
  const rows = people.filter(tabs[tab].test);
  const p = people.find((x) => x.name === sel) ?? people[0];

  useGSAP(
    () => {
      gsap.from("[data-prof]", { y: 8, autoAlpha: 0, duration: 0.3, stagger: 0.04, ease: "power2.out" });
    },
    { scope: card, dependencies: [sel], revertOnUpdate: true },
  );

  const sync = () => {
    if (icon.current) gsap.fromTo(icon.current, { rotate: 0 }, { rotate: 360, duration: 0.8, ease: "power2.inOut" });
    setSynced(new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false }));
  };

  return (
    <section className="mt-5 grid grid-cols-1 gap-5 wide:grid-cols-[1fr_300px]">
      <Card className="min-w-0 p-4">
        <div className="mb-3 flex flex-wrap items-center gap-3">
          <Segmented value={tab} onChange={setTab} items={tabs.map((t) => ({ label: t.label, count: t.count }))} />
          <button className="ml-auto inline-flex h-9 items-center gap-1.5 rounded-xl border border-line px-3 text-[13px] font-medium hover:border-ink/25">
            <Filter className="size-4" /> Department <ChevronDown className="size-4 text-muted" />
          </button>
        </div>
        <div className="overflow-x-auto rounded-xl border border-line">
          <table className="w-full min-w-[620px]">
            <thead className="bg-subtle">
              <tr>
                <th className={cn(th, "pl-4")}>Traveller</th>
                <th className={th}>Grade</th>
                <th className={th}>Department</th>
                <th className={cn(th, "hidden xl:table-cell")}>Approver</th>
                <th className={th}>Profile</th>
                <th className={cn(th, "pr-4 text-right")}>Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((x) => (
                <tr
                  key={x.name}
                  onClick={() => setSel(x.name)}
                  className={cn("cursor-pointer border-t border-line transition-colors", x.name === p.name ? "bg-brand/[0.04]" : "hover:bg-subtle")}
                >
                  <td className={cn(td, "pl-4")}>
                    <div className="flex items-center gap-3">
                      <Avatar initials={x.initials} tone={x.tone} />
                      <div className="leading-tight">
                        <div className="font-semibold">{x.name}</div>
                        <div className="text-[11.5px] text-faint">{x.emp}</div>
                      </div>
                    </div>
                  </td>
                  <td className={td}>{x.grade}</td>
                  <td className={td}>{x.dept}</td>
                  <td className={cn(td, "hidden xl:table-cell")}>{x.approver}</td>
                  <td className={td}>
                    <div className="flex items-center gap-2.5">
                      <span className="h-1.5 w-20 overflow-hidden rounded-full bg-track">
                        <span
                          data-grow-x
                          className={cn("block h-full rounded-full", x.profile >= 90 ? "bg-ok" : x.profile >= 70 ? "bg-warn" : "bg-brand")}
                          style={{ width: `${x.profile}%` }}
                        />
                      </span>
                      <span className="text-[12px] text-muted tabular">{x.profile}%</span>
                    </div>
                  </td>
                  <td className={cn(td, "pr-4 text-right")}>
                    <Pill tone={statusTone[x.status]}>{x.status}</Pill>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="space-y-5 xl:sticky xl:top-[84px] xl:self-start">
        <div ref={card} data-reveal className="overflow-hidden rounded-2xl border border-line bg-surface">
          <div className="hero-blue px-5 pb-5 pt-6 text-center text-white">
            <Avatar initials={p.initials} tone={p.tone} className="mx-auto size-14 text-[16px]" />
            <div data-prof className="mt-3 text-[19px] font-bold">{p.name}</div>
            <div data-prof className="text-[12.5px] text-white/65">{p.role}</div>
          </div>
          <dl className="space-y-2.5 px-5 py-4 text-[13px]">
            {[
              ["Approver", `${p.approver}${p.approver === "Rahul Shah" ? " (L1)" : ""}`],
              ["Seat / meal", p.seat],
              ["Frequent flyer", p.ff],
              ["Passport", p.passport],
              ["Trips this FY", p.trips],
            ].map(([k, v]) => (
              <div key={k} data-prof className="flex justify-between">
                <dt className="text-muted">{k}</dt>
                <dd className={cn("font-semibold", (v === "Missing" || v === "Not added") && "text-danger")}>{v}</dd>
              </div>
            ))}
          </dl>
          <div className="grid grid-cols-2 gap-3 px-5 pb-5">
            <button className="h-11 rounded-xl border border-line text-[14px] font-semibold hover:border-ink/25">Edit</button>
            <button className="h-11 rounded-xl bg-brand text-[14px] font-semibold text-white transition-colors hover:bg-brand-600">
              Book for {p.name.split(" ")[0]}
            </button>
          </div>
        </div>

        <Card>
          <CardHeader
            icon={RefreshCw}
            title="HRMS sync"
            action={
              <button onClick={sync} className="inline-flex items-center gap-1 text-[13px] font-semibold text-brand">
                <RefreshCw ref={icon} className="size-3.5" /> Sync now
              </button>
            }
          />
          <div className="flex items-center gap-2 rounded-xl bg-ok/10 px-3.5 py-2.5 text-[13px] font-medium text-ok">
            <CircleCheck className="size-4" /> Last sync {synced} · 3 joiners, 1 leaver
          </div>
          <p className="mt-3 text-[12px] text-muted">Leavers are deactivated automatically and their open trips flagged to you.</p>
        </Card>
      </div>
    </section>
  );
}
