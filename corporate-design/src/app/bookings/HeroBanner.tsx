"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Plane, Radio } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Bookings hero: copy on the left, a live departures board on the right —
 * useful at a glance for a travel admin instead of decorative artwork.
 */

type Status = "Boarding" | "On time" | "Delayed 20m" | "Landed";

const departures: { initials: string; color: string; name: string; route: string; time: string; status: Status }[] = [
  { initials: "PN", color: "bg-[#f29d0b]", name: "Priya Nair", route: "BOM → DXB · 6E-1407", time: "06:15", status: "Boarding" },
  { initials: "AT", color: "bg-[#0ea5b7]", name: "Aman Tiwari", route: "DEL → SIN · SQ-403", time: "09:40", status: "On time" },
  { initials: "KM", color: "bg-[#7c3aed]", name: "Karan Mehta", route: "BLR → PNQ · QP-1188", time: "11:05", status: "Delayed 20m" },
  { initials: "VR", color: "bg-[#12a150]", name: "Vikram Rao", route: "LHR → BOM · AI-130", time: "04:50", status: "Landed" },
];

const statusClass: Record<Status, string> = {
  Boarding: "bg-[#e3262e] text-white",
  "On time": "bg-[#12a150]/20 text-[#5ee39a]",
  "Delayed 20m": "bg-[#f29d0b]/20 text-[#ffc65c]",
  Landed: "bg-white/10 text-white/70",
};

export function HeroBanner() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-board]", { x: 24, autoAlpha: 0, duration: 0.6, ease: "power3.out", delay: 0.1 });
        gsap.from("[data-dep]", { y: 10, autoAlpha: 0, duration: 0.4, stagger: 0.08, delay: 0.35, ease: "power2.out" });
        // the live dot pulses like a radar ping
        gsap.to("[data-ping]", { scale: 2.4, autoAlpha: 0, duration: 1.4, repeat: -1, ease: "power1.out" });
        // the boarding pill breathes so the eye finds it
        gsap.to("[data-boarding]", { opacity: 0.65, duration: 0.9, yoyo: true, repeat: -1, ease: "sine.inOut" });
      });
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      data-reveal
      className="relative grid min-h-[260px] overflow-hidden rounded-[22px] bg-gradient-to-br from-[#2a2654] via-[#231f48] to-[#16132f] text-white md:grid-cols-[1.15fr_1fr]"
    >
      {/* soft glow + dotted grid */}
      <span className="pointer-events-none absolute -left-20 -top-24 size-72 rounded-full bg-[#e3262e]/25 blur-3xl" />
      <span
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "18px 18px" }}
      />

      {/* copy */}
      <div className="relative z-10 flex flex-col justify-center p-8">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold tracking-[0.08em] text-white/85 uppercase">
          <Plane className="size-3.5 text-[#ff6b6b]" /> Corporate travel
        </span>
        <h1 className="mt-3 text-[clamp(26px,2.3vw,34px)] leading-[1.12] font-bold tracking-[-0.03em]">
          <span className="whitespace-nowrap">Plan. Book. Travel.</span>
          <br />
          <span className="whitespace-nowrap text-[#ff5a5f]">Smarter with Arika.</span>
        </h1>
        <p className="mt-3 max-w-[340px] text-[14px] leading-relaxed text-white/70">
          Your corporate travel &amp; business operations platform — CSBT + CBOS in one place.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <button className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#e3262e] px-5 text-[14px] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(227,38,46,0.8)] transition-transform hover:-translate-y-0.5">
            Explore CSBT <ArrowRight className="size-4" />
          </button>
          <span className="text-[12.5px] text-white/60">
            <b className="text-white">98%</b> on-time this month
          </span>
        </div>
      </div>

      {/* live departures board */}
      <div className="relative z-10 hidden p-5 pl-0 md:block">
        <div data-board className="h-full rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-[13px] font-semibold">
              <span className="relative grid size-2.5 place-items-center">
                <span data-ping className="absolute size-2.5 rounded-full bg-[#5ee39a]" />
                <span className="size-2.5 rounded-full bg-[#5ee39a]" />
              </span>
              Live departures
            </div>
            <span className="flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[11.5px] text-white/60">
              <Radio className="size-3.5" /> 23 in transit
            </span>
          </div>
          <ul className="mt-3 space-y-1.5">
            {departures.map((d) => (
              <li key={d.name} data-dep className="flex items-center gap-2.5 rounded-xl px-2 py-1.5 transition-colors hover:bg-white/[0.06]">
                <span className={cn("grid size-7 shrink-0 place-items-center rounded-full text-[10px] font-bold", d.color)}>
                  {d.initials}
                </span>
                <div className="min-w-0 flex-1 leading-tight">
                  <div className="truncate text-[12.5px] font-semibold">{d.name}</div>
                  <div className="truncate text-[11px] text-white/55">{d.route}</div>
                </div>
                <span className="text-[12px] font-semibold tabular text-white/80">{d.time}</span>
                <span
                  {...(d.status === "Boarding" ? { "data-boarding": true } : {})}
                  className={cn("w-[78px] rounded-md py-0.5 text-center text-[10.5px] font-semibold", statusClass[d.status])}
                >
                  {d.status}
                </span>
              </li>
            ))}
          </ul>
          <Link href="/travellers" className="mt-2 inline-flex items-center gap-1 px-2 text-[12px] font-semibold text-white/75 hover:text-white">
            Track all travellers <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
