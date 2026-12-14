import type { Metadata } from "next";
import {
  Activity,
  Check,
  CircleCheck,
  Clock,
  Download,
  FileText,
  Globe,
  Lock,
  MoreVertical,
  ShieldCheck,
  Umbrella,
} from "lucide-react";
import { Page } from "@/components/motion/Page";
import { Button, Card, CardHeader, LinkAction, PageHeader, Pill, th, td } from "@/components/ui";
import { Flag } from "@/components/travel";
import { cn } from "@/lib/cn";
import type { Tone } from "@/lib/tones";

export const metadata: Metadata = { title: "Visa & Documents" };

const visas: { country: "ae" | "sg" | "eu"; title: string; sub: string; status: string; tone: Tone }[] = [
  { country: "ae", title: "UAE · 30-day e-Visa", sub: "Valid till 12 Jan 2027 · single entry", status: "Active", tone: "green" },
  { country: "sg", title: "Singapore · business visa", sub: "Applied 8 Dec via Visa Portal · decision ≈ 4 days", status: "In progress", tone: "amber" },
  { country: "eu", title: "Schengen · Type C", sub: "Expired 2 Sep 2026", status: "Expired", tone: "red" },
];

const steps: { title: string; sub: string; state: "done" | "now" | "todo" }[] = [
  { title: "Documents", sub: "Uploaded 8 Dec", state: "done" },
  { title: "Travel desk check", sub: "Approved 8 Dec", state: "done" },
  { title: "Submitted to embassy", sub: "Visa Portal API · 9 Dec", state: "now" },
  { title: "Decision", sub: "Expected 13 Dec", state: "todo" },
  { title: "e-Visa issued", sub: "Added to wallet", state: "todo" },
];

const checklist: { label: string; done: boolean }[] = [
  { label: "Passport scan", done: true },
  { label: "Photo 35×45mm", done: true },
  { label: "Invitation letter", done: true },
  { label: "Company cover letter", done: true },
  { label: "Bank statement · 3 mo", done: true },
  { label: "Hotel booking", done: false },
];

const readiness: { trip: string; dates: string; passport: [string, Tone]; visa: [string, Tone]; insurance: [string, Tone] }[] = [
  { trip: "Dubai · client meeting", dates: "14–17 Dec", passport: ["Valid", "green"], visa: ["Active", "green"], insurance: ["Active", "green"] },
  { trip: "Singapore · conference", dates: "18–22 Jan", passport: ["Valid", "green"], visa: ["In progress", "amber"], insurance: ["Add", "slate"] },
  { trip: "Bangkok · offsite", dates: "4–7 Feb", passport: ["Valid", "green"], visa: ["On arrival", "red"], insurance: ["Add", "slate"] },
];

export default function VisaPage() {
  return (
    <Page>
      <PageHeader
        crumbs={<>Employee <span>/</span> Visa &amp; Documents</>}
        title="Visa & documents"
        subtitle="Your secure travel wallet — encrypted, shared only with the travel desk when booking"
        actions={<Button arrow>Apply for visa</Button>}
      />

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-[420px_1fr]">
        {/* passport */}
        <div
          data-reveal
          className="relative overflow-hidden rounded-2xl hero-green p-6 text-white shadow-[0_24px_48px_-28px_rgba(27,52,148,0.9)]"
        >
          <div className="pointer-events-none absolute -right-16 -top-20 size-56 rounded-full bg-brand/20 blur-3xl" />
          <div className="relative flex items-center gap-2 text-[11.5px] font-semibold tracking-[0.1em] text-white/80 uppercase">
            <Globe className="size-4 text-warn" /> Republic of India · Passport
            <Pill tone="green" className="ml-auto bg-[#e7f7ef] text-ok">Verified</Pill>
          </div>
          <div className="relative mt-5 text-[24px] font-bold tracking-[0.02em]">PRIYA NAIR</div>
          <div className="relative mt-4 grid grid-cols-3 gap-4">
            {[
              ["Passport no.", "Z•••••482"],
              ["Expires", "08 Mar 2031"],
              ["Nationality", "Indian"],
            ].map(([k, v]) => (
              <div key={k}>
                <div className="text-[10.5px] font-semibold tracking-[0.1em] text-white/60 uppercase">{k}</div>
                <div className="mt-1 text-[15px] font-semibold">{v}</div>
              </div>
            ))}
          </div>
          <div className="relative mt-10 flex items-center gap-2 text-[12px] text-white/65">
            <Lock className="size-3.5" /> Masked · last used for BK-24622 on 10 Dec
          </div>
        </div>

        <Card>
          <CardHeader icon={FileText} title="Visas & permits" action={<LinkAction>Add</LinkAction>} />
          <ul className="space-y-2.5">
            {visas.map((v) => (
              <li key={v.title} className="flex items-center gap-3 rounded-xl bg-subtle px-3.5 py-3">
                <Flag country={v.country} />
                <div className="min-w-0 flex-1 leading-tight">
                  <div className="text-[14px] font-semibold">{v.title}</div>
                  <div className="text-[12px] leading-snug text-muted">{v.sub}</div>
                </div>
                <Pill tone={v.tone}>{v.status}</Pill>
              </li>
            ))}
          </ul>
        </Card>
      </section>

      <section className="mt-5 grid grid-cols-1 gap-5 wide:grid-cols-[1fr_330px]">
        <Card className="min-w-0">
          <CardHeader
            icon={Activity}
            title="Singapore business visa · VISA-7731"
            action={<Pill tone="red">Step 3 of 5</Pill>}
          />
          <div className="no-scrollbar -mx-1 overflow-x-auto px-1">
          <ol className="grid min-w-[560px] grid-cols-5 gap-2">
            {steps.map((s, i) => (
              <li key={s.title} className="relative">
                {i < steps.length - 1 && (
                  <span className="absolute left-7 right-0 top-[13px] h-0.5 bg-track">
                    <span
                      data-grow-x
                      className={cn("block h-full", s.state === "done" ? "w-full bg-ok" : "w-0")}
                    />
                  </span>
                )}
                <span
                  className={cn(
                    "relative z-10 grid size-7 place-items-center rounded-full",
                    s.state === "done" && "bg-ok text-white",
                    s.state === "now" && "bg-brand text-white shadow-[0_0_0_5px_rgba(36,66,184,0.15)]",
                    s.state === "todo" && "bg-track text-muted",
                  )}
                >
                  {s.state === "done" ? (
                    <Check className="size-3.5" strokeWidth={3} />
                  ) : s.state === "now" ? (
                    <Clock className="size-3.5" strokeWidth={2.6} />
                  ) : (
                    <MoreVertical className="size-3.5" />
                  )}
                </span>
                <div className={cn("mt-2.5 text-[13.5px] font-semibold", s.state === "todo" && "text-muted")}>{s.title}</div>
                <div className="text-[11.5px] text-faint">{s.sub}</div>
              </li>
            ))}
          </ol>
          </div>

          <div className="mt-5 rounded-xl bg-subtle p-4">
            <div className="text-[14px] font-semibold">Document checklist</div>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {checklist.map((c) => (
                <div
                  key={c.label}
                  className="flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-[13px]"
                >
                  {c.done ? (
                    <CircleCheck className="size-4 text-ok" />
                  ) : (
                    <Clock className="size-4 text-[#d98200]" />
                  )}
                  {c.label}
                </div>
              ))}
            </div>
          </div>

          <h3 className="mt-5 text-[14px] font-semibold">Upcoming trips · document readiness</h3>
          <div className="mt-3 overflow-x-auto rounded-xl border border-line">
            <table className="w-full min-w-[560px]">
              <thead className="bg-subtle">
                <tr>
                  <th className={cn(th, "pl-4")}>Trip</th>
                  <th className={th}>Dates</th>
                  <th className={th}>Passport</th>
                  <th className={th}>Visa</th>
                  <th className={cn(th, "pr-4")}>Insurance</th>
                </tr>
              </thead>
              <tbody>
                {readiness.map((r) => (
                  <tr key={r.trip} className="border-t border-line">
                    <td className={cn(td, "pl-4 font-semibold")}>{r.trip}</td>
                    <td className={td}>{r.dates}</td>
                    <td className={td}><Pill tone={r.passport[1]}>{r.passport[0]}</Pill></td>
                    <td className={td}><Pill tone={r.visa[1]}>{r.visa[0]}</Pill></td>
                    <td className={cn(td, "pr-4")}><Pill tone={r.insurance[1]}>{r.insurance[0]}</Pill></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="h-fit">
          <CardHeader icon={Umbrella} title="Travel insurance" />
          <div className="flex items-center gap-3 rounded-xl bg-teal/10 px-3.5 py-3">
            <span className="grid size-9 place-items-center rounded-lg bg-surface text-teal">
              <ShieldCheck className="size-4.5" />
            </span>
            <div className="leading-tight">
              <div className="text-[14px] font-semibold">ASEGO · Business Travel</div>
              <div className="text-[12px] text-muted">Dubai trip · cover $50,000 · active</div>
            </div>
          </div>
          <a href="#" className="mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-brand">
            Download policy PDF <Download className="size-4" />
          </a>
        </Card>
      </section>
    </Page>
  );
}
