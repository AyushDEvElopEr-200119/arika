"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  Bell,
  Check,
  Globe,
  KeyRound,
  Laptop,
  LogOut,
  Monitor,
  Moon,
  Smartphone,
  Sun,
  UserRoundCheck,
  type LucideIcon,
} from "lucide-react";
import { Button, Card, CardHeader, PageHeader, Pill } from "@/components/ui";
import { cn } from "@/lib/cn";

const sections: { id: string; label: string; icon: LucideIcon }[] = [
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: KeyRound },
  { id: "preferences", label: "Preferences", icon: Globe },
  { id: "delegation", label: "Delegation", icon: UserRoundCheck },
];

function Toggle({ on, onChange, label }: { on: boolean; onChange: () => void; label: string }) {
  return (
    <button
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onChange}
      className={cn("relative h-6 w-11 shrink-0 rounded-full transition-colors", on ? "bg-brand" : "bg-track")}
    >
      <span className={cn("absolute top-0.5 size-5 rounded-full bg-[#fff] shadow transition-all", on ? "left-[22px]" : "left-0.5")} />
    </button>
  );
}

/* theme follows the same html.dark class + localStorage key as the header toggle */
function useDarkClass() {
  return useSyncExternalStore(
    (cb) => {
      const mo = new MutationObserver(cb);
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
      return () => mo.disconnect();
    },
    () => document.documentElement.classList.contains("dark"),
    () => false,
  );
}

const notifRows = [
  { key: "approval", title: "New approval request", sub: "When a trip needs your decision" },
  { key: "sla", title: "SLA about to breach", sub: "30 minutes before auto-escalation" },
  { key: "budget", title: "Budget alerts", sub: "Cost centre crosses 80% / 95%" },
  { key: "invoice", title: "Invoices & payments", sub: "New invoice, due date, payment received" },
  { key: "digest", title: "Weekly digest", sub: "Monday 08:00 summary of spend and exceptions" },
] as const;
type NotifKey = (typeof notifRows)[number]["key"];
const channels = ["Email", "In-app", "WhatsApp"] as const;

export function SettingsView() {
  const [section, setSection] = useState(0);
  const [notif, setNotif] = useState<Record<NotifKey, Record<(typeof channels)[number], boolean>>>({
    approval: { Email: true, "In-app": true, WhatsApp: true },
    sla: { Email: true, "In-app": true, WhatsApp: false },
    budget: { Email: true, "In-app": true, WhatsApp: false },
    invoice: { Email: true, "In-app": false, WhatsApp: false },
    digest: { Email: true, "In-app": false, WhatsApp: false },
  });
  const [twoFA, setTwoFA] = useState(true);
  const [sessions, setSessions] = useState([
    { id: 1, icon: Laptop, device: "Chrome · Windows", where: "Mumbai · this device", current: true },
    { id: 2, icon: Smartphone, device: "Arika app · iPhone", where: "Mumbai · 2h ago", current: false },
    { id: 3, icon: Monitor, device: "Edge · Windows", where: "Pune · 3 days ago", current: false },
  ]);
  const [prefs, setPrefs] = useState({ language: "English (India)", currency: "INR ₹", timezone: "Asia/Kolkata (IST)", dateFormat: "14 Dec 2026" });
  const [delegate, setDelegate] = useState({ on: false, to: "Priya Nair", from: "2026-12-24", until: "2027-01-02" });
  const [saved, setSaved] = useState(false);
  const dark = useDarkClass();
  const panel = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from("[data-sec]", { y: 10, autoAlpha: 0, duration: 0.35, stagger: 0.05, ease: "power2.out" });
    },
    { scope: panel, dependencies: [section], revertOnUpdate: true },
  );

  const setTheme = (mode: "light" | "dark") => {
    document.documentElement.classList.toggle("dark", mode === "dark");
    try {
      localStorage.setItem("theme", mode);
    } catch {}
  };

  const save = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <>
      <PageHeader
        crumbs={<>Account <span>/</span> Settings</>}
        title="Account settings"
        subtitle="Notifications, security and how the portal works for you"
        actions={
          <Button icon={saved ? Check : undefined} onClick={save} className={cn(saved && "bg-ok hover:bg-ok")}>
            {saved ? "Saved" : "Save changes"}
          </Button>
        }
      />

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-[220px_1fr]">
        <Card className="h-fit p-3">
          <ul className="space-y-0.5">
            {sections.map((s, i) => (
              <li key={s.id}>
                <button
                  onClick={() => setSection(i)}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-[14px] transition-colors",
                    i === section ? "bg-brand/[0.08] font-semibold text-brand" : "hover:bg-subtle",
                  )}
                >
                  <s.icon className="size-4" /> {s.label}
                </button>
              </li>
            ))}
          </ul>
        </Card>

        <div ref={panel} className="min-w-0 space-y-5">
          {section === 0 && (
            <Card data-sec>
              <CardHeader icon={Bell} title="Notifications" />
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px]">
                  <thead>
                    <tr className="text-left text-[11.5px] font-semibold tracking-[0.08em] text-muted uppercase">
                      <th className="pb-3">Event</th>
                      {channels.map((c) => (
                        <th key={c} className="w-24 pb-3 text-center">{c}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {notifRows.map((r) => (
                      <tr key={r.key} className="border-t border-line">
                        <td className="py-3.5 pr-4">
                          <div className="text-[14px] font-semibold">{r.title}</div>
                          <div className="text-[12px] text-muted">{r.sub}</div>
                        </td>
                        {channels.map((c) => (
                          <td key={c} className="text-center">
                            <span className="inline-flex">
                              <Toggle
                                label={`${r.title} by ${c}`}
                                on={notif[r.key][c]}
                                onChange={() => setNotif((n) => ({ ...n, [r.key]: { ...n[r.key], [c]: !n[r.key][c] } }))}
                              />
                            </span>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}

          {section === 1 && (
            <>
              <Card data-sec>
                <CardHeader icon={KeyRound} title="Sign-in & security" />
                <div className="flex items-center gap-4 border-b border-line pb-4">
                  <div className="flex-1">
                    <div className="text-[14px] font-semibold">Two-factor authentication</div>
                    <div className="text-[12px] text-muted">Ask for a code from your authenticator app at sign-in</div>
                  </div>
                  <Pill tone={twoFA ? "green" : "amber"}>{twoFA ? "On" : "Off"}</Pill>
                  <Toggle label="Two-factor authentication" on={twoFA} onChange={() => setTwoFA((v) => !v)} />
                </div>
                <div className="flex items-center gap-4 pt-4">
                  <div className="flex-1">
                    <div className="text-[14px] font-semibold">Single sign-on</div>
                    <div className="text-[12px] text-muted">Managed by Nexora IT through Microsoft Entra ID</div>
                  </div>
                  <Pill tone="violet" dot={false}>SSO</Pill>
                </div>
              </Card>
              <Card data-sec>
                <CardHeader
                  icon={Laptop}
                  title="Active sessions"
                  action={
                    sessions.length > 1 && (
                      <button
                        onClick={() => setSessions((s) => s.filter((x) => x.current))}
                        className="text-[13px] font-semibold text-brand"
                      >
                        Sign out all others
                      </button>
                    )
                  }
                />
                <ul className="space-y-2.5">
                  {sessions.map((s) => (
                    <li key={s.id} className="flex items-center gap-3 rounded-xl bg-subtle px-3.5 py-3">
                      <s.icon className="size-5 text-muted" />
                      <div className="flex-1 leading-tight">
                        <div className="text-[13.5px] font-semibold">{s.device}</div>
                        <div className="text-[12px] text-muted">{s.where}</div>
                      </div>
                      {s.current ? (
                        <Pill tone="green">This device</Pill>
                      ) : (
                        <button
                          onClick={() => setSessions((all) => all.filter((x) => x.id !== s.id))}
                          className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-muted hover:text-brand"
                        >
                          <LogOut className="size-3.5" /> Sign out
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              </Card>
            </>
          )}

          {section === 2 && (
            <>
              <Card data-sec>
                <CardHeader icon={Sun} title="Appearance" />
                <div className="grid grid-cols-2 gap-3 sm:max-w-[420px]">
                  {(["light", "dark"] as const).map((m) => {
                    const on = (m === "dark") === dark;
                    return (
                      <button
                        key={m}
                        onClick={() => setTheme(m)}
                        className={cn(
                          "rounded-xl border p-3 text-left transition-all",
                          on ? "border-brand shadow-[0_0_0_1px_var(--color-brand)]" : "border-line hover:border-ink/25",
                        )}
                      >
                        <div className={cn("h-16 rounded-lg p-2", m === "dark" ? "bg-[#16132f]" : "bg-[#f4f5f9]")}>
                          <div className={cn("h-2 w-10 rounded", m === "dark" ? "bg-[#2f2b55]" : "bg-[#dfe1ea]")} />
                          <div className={cn("mt-2 h-6 rounded", m === "dark" ? "bg-[#211d40]" : "bg-[#fff]")} />
                        </div>
                        <div className="mt-2 flex items-center gap-1.5 text-[13.5px] font-semibold capitalize">
                          {m === "dark" ? <Moon className="size-4" /> : <Sun className="size-4" />} {m}
                          {on && <Check className="ml-auto size-4 text-brand" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </Card>
              <Card data-sec>
                <CardHeader icon={Globe} title="Region & formats" />
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {(
                    [
                      ["language", "Language", ["English (India)", "English (UK)", "हिन्दी"]],
                      ["currency", "Display currency", ["INR ₹", "USD $", "AED د.إ"]],
                      ["timezone", "Time zone", ["Asia/Kolkata (IST)", "Asia/Dubai (GST)", "Europe/London (GMT)"]],
                      ["dateFormat", "Date format", ["14 Dec 2026", "14/12/2026", "2026-12-14"]],
                    ] as const
                  ).map(([key, label, opts]) => (
                    <label key={key} className="block">
                      <span className="text-[12px] font-semibold tracking-[0.04em] text-muted">{label}</span>
                      <select
                        value={prefs[key]}
                        onChange={(e) => setPrefs((p) => ({ ...p, [key]: e.target.value }))}
                        className="mt-1.5 h-11 w-full rounded-xl border border-line bg-surface px-3 text-[14px] outline-none focus:border-brand"
                      >
                        {opts.map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    </label>
                  ))}
                </div>
              </Card>
            </>
          )}

          {section === 3 && (
            <Card data-sec>
              <CardHeader icon={UserRoundCheck} title="Out-of-office delegation" />
              <div className="flex items-center gap-4 rounded-xl bg-subtle px-4 py-3.5">
                <div className="flex-1">
                  <div className="text-[14px] font-semibold">Hand my approvals to someone while I&apos;m away</div>
                  <div className="text-[12px] text-muted">They approve on your behalf; the audit trail records both names</div>
                </div>
                <Toggle label="Delegation" on={delegate.on} onChange={() => setDelegate((d) => ({ ...d, on: !d.on }))} />
              </div>
              <div className={cn("mt-4 grid grid-cols-1 gap-4 transition-opacity md:grid-cols-3", !delegate.on && "pointer-events-none opacity-45")}>
                <label className="block">
                  <span className="text-[12px] font-semibold tracking-[0.04em] text-muted">Delegate to</span>
                  <select
                    value={delegate.to}
                    onChange={(e) => setDelegate((d) => ({ ...d, to: e.target.value }))}
                    className="mt-1.5 h-11 w-full rounded-xl border border-line bg-surface px-3 text-[14px] outline-none focus:border-brand"
                  >
                    {["Priya Nair", "Vikram Rao", "Meera Iyer", "Anil Desai"].map((n) => (
                      <option key={n}>{n}</option>
                    ))}
                  </select>
                </label>
                {(["from", "until"] as const).map((k) => (
                  <label key={k} className="block">
                    <span className="text-[12px] font-semibold tracking-[0.04em] text-muted capitalize">{k}</span>
                    <input
                      type="date"
                      value={delegate[k]}
                      onChange={(e) => setDelegate((d) => ({ ...d, [k]: e.target.value }))}
                      className="mt-1.5 h-11 w-full rounded-xl border border-line bg-surface px-3 text-[14px] outline-none focus:border-brand"
                    />
                  </label>
                ))}
              </div>
              {delegate.on && (
                <p className="mt-4 flex items-center gap-2 text-[13px] text-ok">
                  <Check className="size-4" /> {delegate.to} will approve for you from {delegate.from} to {delegate.until}.
                </p>
              )}
            </Card>
          )}
        </div>
      </section>
    </>
  );
}
