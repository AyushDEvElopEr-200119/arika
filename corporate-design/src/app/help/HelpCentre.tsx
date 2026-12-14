"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  Activity,
  ArrowRight,
  Check,
  ChevronDown,
  LifeBuoy,
  Mail,
  MessageCircle,
  Phone,
  Search,
  Ticket,
  type LucideIcon,
} from "lucide-react";
import { Card, CardHeader, Pill } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { Tone } from "@/lib/tones";

const topics = ["All", "Approvals", "Policy", "Billing", "Travellers"] as const;
type Topic = (typeof topics)[number];

const faqs: { topic: Exclude<Topic, "All">; q: string; a: string }[] = [
  { topic: "Approvals", q: "How do I approve a trip that is out of policy?", a: "Open Approvals, pick the request and add a remark — remarks are required for exceptions. Then choose Approve exception. The audit trail records your note." },
  { topic: "Approvals", q: "What happens when an approval SLA is breached?", a: "The request auto-escalates to the next level (usually L2) and both approvers are notified. You can still act on it until the next approver does." },
  { topic: "Approvals", q: "Can someone approve for me while I'm on leave?", a: "Yes. Go to Account settings → Delegation, switch it on and pick a delegate and dates." },
  { topic: "Policy", q: "How do I change fare caps for a grade band?", a: "Travel Policy → Flights → Edit bands. Changes save to a draft version (v4); publishing makes them live for every search." },
  { topic: "Policy", q: "Do policy changes affect trips already booked?", a: "No. Bookings keep the policy version they were made under; only new searches use the published version." },
  { topic: "Billing", q: "When are consolidated invoices raised?", a: "Twice a month — for the 1st–15th and the 16th–end — with 30-day credit terms. Credit notes for refunds are issued separately." },
  { topic: "Billing", q: "How do I download GST invoices for input credit?", a: "Invoices & Credit → download icon on any invoice, or GST summary → GSTR-2B for the full reconciliation file." },
  { topic: "Travellers", q: "How are new employees added?", a: "Travellers sync nightly from HRMS at 02:00. You can also Import CSV or Add traveller manually." },
  { topic: "Travellers", q: "What happens to a leaver's open trips?", a: "Leavers are deactivated automatically and their upcoming bookings are flagged to you for cancellation or reassignment." },
];

const contacts: { icon: LucideIcon; tone: Tone; title: string; sub: string; action: string; href: string }[] = [
  { icon: MessageCircle, tone: "green", title: "Chat with travel desk", sub: "Replies in ~2 min · 24/7", action: "Start chat", href: "#ticket" },
  { icon: Phone, tone: "red", title: "Call 24/7 helpline", sub: "+91 22 6900 1234", action: "Call now", href: "tel:+912269001234" },
  { icon: Mail, tone: "violet", title: "Email support", sub: "traveldesk@arikatravels.com", action: "Send email", href: "mailto:traveldesk@arikatravels.com" },
];

const status: { name: string; state: string; tone: Tone }[] = [
  { name: "Flight search & booking", state: "Operational", tone: "green" },
  { name: "Hotel inventory", state: "Operational", tone: "green" },
  { name: "Approvals & notifications", state: "Operational", tone: "green" },
  { name: "Amadeus GDS", state: "Degraded · slow fares", tone: "amber" },
  { name: "Payments (Razorpay)", state: "Operational", tone: "green" },
];

export function HelpCentre() {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<Topic>("All");
  const [open, setOpen] = useState<string | null>(faqs[0].q);
  const [ticket, setTicket] = useState({ subject: "", category: "Booking issue", priority: "Normal", details: "" });
  const [tickets, setTickets] = useState([{ id: "TKT-50412", subject: "Refund for cancelled BK-24311", status: "In progress", tone: "amber" as Tone }]);
  const [sent, setSent] = useState<string | null>(null);
  const answer = useRef<Record<string, HTMLDivElement | null>>({});

  const q = query.trim().toLowerCase();
  const shown = faqs.filter((f) => (topic === "All" || f.topic === topic) && (!q || `${f.q} ${f.a}`.toLowerCase().includes(q)));

  const toggle = (key: string) => setOpen((o) => (o === key ? null : key));

  // expand the answer once it has mounted
  useGSAP(() => {
    const el = open && answer.current[open];
    if (el) gsap.fromTo(el, { height: 0, autoAlpha: 0 }, { height: "auto", autoAlpha: 1, duration: 0.3, ease: "power2.out" });
  }, { dependencies: [open] });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticket.subject.trim()) return;
    const id = `TKT-${50413 + tickets.length}`;
    setTickets((t) => [{ id, subject: ticket.subject, status: "Open", tone: "violet" }, ...t]);
    setSent(id);
    setTicket({ subject: "", category: "Booking issue", priority: "Normal", details: "" });
  };

  return (
    <>
      {/* search hero */}
      <section
        data-head
        className="relative mt-6 overflow-hidden rounded-[22px] hero-blue px-8 py-9 text-white"
      >
        <span className="pointer-events-none absolute -right-16 -top-20 size-72 rounded-full bg-brand/25 blur-3xl" />
        <div className="relative max-w-[620px]">
          <div className="text-[12px] font-semibold tracking-[0.1em] text-white/60 uppercase">Account / Help &amp; support</div>
          <h1 className="mt-2 text-[30px] font-bold tracking-[-0.025em]">How can we help, Rahul?</h1>
          <label className="mt-5 flex h-12 items-center gap-3 rounded-xl bg-[#fff] px-4 text-[#16132f] shadow-[0_16px_32px_-18px_rgba(0,0,0,0.6)]">
            <Search className="size-5 text-[#9a9cb4]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search approvals, invoices, policy…"
              className="w-full bg-transparent text-[15px] outline-none placeholder:text-[#9a9cb4]"
            />
          </label>
          <div className="mt-4 flex flex-wrap gap-2">
            {topics.map((t) => (
              <button
                key={t}
                onClick={() => setTopic(t)}
                className={cn(
                  "h-8 rounded-full px-3.5 text-[13px] font-medium transition-colors",
                  t === topic ? "bg-[#fff] text-[#16132f]" : "bg-white/10 text-white/85 hover:bg-white/15",
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
        {contacts.map((c) => (
          <a
            key={c.title}
            href={c.href}
            data-reveal
            className="group flex items-start gap-4 rounded-2xl border border-line bg-surface p-4 transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-20px_rgba(22,19,47,0.5)]"
          >
            <span className={cn("grid size-11 place-items-center rounded-xl", c.tone === "green" ? "bg-ok/10 text-ok" : c.tone === "red" ? "bg-brand/10 text-brand" : "bg-violet/10 text-violet")}>
              <c.icon className="size-5" />
            </span>
            <div className="min-w-0 flex-1 leading-tight">
              <div className="text-[14.5px] font-semibold">{c.title}</div>
              <div className="mt-0.5 break-all text-[12px] text-muted">{c.sub}</div>
              <span className="mt-2 inline-flex items-center gap-1 text-[12.5px] font-semibold text-brand">
                {c.action} <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </a>
        ))}
      </section>

      <section className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-[1fr_360px]">
        <Card>
          <CardHeader icon={LifeBuoy} title="Frequently asked questions" action={<span className="text-[12.5px] text-muted">{shown.length} articles</span>} />
          {shown.length === 0 ? (
            <p className="py-8 text-center text-[14px] text-muted">
              No articles match “{query}”. Raise a ticket and the travel desk will help.
            </p>
          ) : (
            <ul className="divide-y divide-line">
              {shown.map((f) => {
                const isOpen = open === f.q;
                return (
                  <li key={f.q}>
                    <button onClick={() => toggle(f.q)} className="flex w-full items-center gap-3 py-3.5 text-left">
                      <Pill tone="slate" dot={false} className="w-[78px] justify-center">
                        {f.topic}
                      </Pill>
                      <span className="flex-1 text-[14px] font-semibold">{f.q}</span>
                      <ChevronDown className={cn("size-4 text-muted transition-transform", isOpen && "rotate-180")} />
                    </button>
                    {isOpen && (
                      <div
                        ref={(el) => {
                          answer.current[f.q] = el;
                        }}
                        className="overflow-hidden"
                      >
                        <p className="pb-4 pl-[90px] pr-6 text-[13.5px] leading-relaxed text-muted">{f.a}</p>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </Card>

        <div className="space-y-5">
          <Card id="ticket">
            <CardHeader icon={Ticket} title="Raise a ticket" />
            <form onSubmit={submit} className="space-y-3">
              <input
                value={ticket.subject}
                onChange={(e) => setTicket((t) => ({ ...t, subject: e.target.value }))}
                placeholder="Subject — e.g. Reissue for BK-24622"
                className="h-11 w-full rounded-xl border border-line bg-surface px-3.5 text-[14px] outline-none focus:border-brand"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={ticket.category}
                  onChange={(e) => setTicket((t) => ({ ...t, category: e.target.value }))}
                  className="h-11 rounded-xl border border-line bg-surface px-3 text-[13.5px] outline-none focus:border-brand"
                >
                  {["Booking issue", "Refund / cancellation", "Invoice & GST", "Portal access", "Other"].map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
                <select
                  value={ticket.priority}
                  onChange={(e) => setTicket((t) => ({ ...t, priority: e.target.value }))}
                  className="h-11 rounded-xl border border-line bg-surface px-3 text-[13.5px] outline-none focus:border-brand"
                >
                  {["Normal", "High", "Urgent · traveller stranded"].map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </div>
              <textarea
                value={ticket.details}
                onChange={(e) => setTicket((t) => ({ ...t, details: e.target.value }))}
                rows={3}
                placeholder="What happened? Add booking IDs or PNRs if you have them."
                className="w-full resize-none rounded-xl border border-line bg-surface px-3.5 py-2.5 text-[14px] outline-none focus:border-brand"
              />
              <button
                type="submit"
                disabled={!ticket.subject.trim()}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand text-[14px] font-semibold text-white transition-colors hover:bg-brand-600 disabled:opacity-50"
              >
                Submit ticket <ArrowRight className="size-4" />
              </button>
            </form>
            {sent && (
              <div className="mt-3 flex items-center gap-2 rounded-xl bg-ok/10 px-3.5 py-2.5 text-[13px] font-medium text-ok">
                <Check className="size-4" /> {sent} created — the travel desk will reply within 30 min
              </div>
            )}
            <ul className="mt-4 space-y-2">
              {tickets.map((t) => (
                <li key={t.id} className="flex items-center gap-3 rounded-xl bg-subtle px-3.5 py-2.5">
                  <div className="min-w-0 flex-1 leading-tight">
                    <div className="text-[11.5px] font-semibold text-muted">{t.id}</div>
                    <div className="text-[13px] leading-snug font-medium">{t.subject}</div>
                  </div>
                  <Pill tone={t.tone}>{t.status}</Pill>
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <CardHeader icon={Activity} title="Service status" />
            <ul className="space-y-2.5">
              {status.map((s) => (
                <li key={s.name} className="flex items-center justify-between gap-3 text-[13px]">
                  <span>{s.name}</span>
                  <Pill tone={s.tone}>{s.state}</Pill>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>
    </>
  );
}
