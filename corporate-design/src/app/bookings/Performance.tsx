"use client";

import { useState } from "react";
import { ArrowUp, BarChart3, ChevronDown } from "lucide-react";
import { Card, CardHeader } from "@/components/ui";
import { LineChart } from "@/components/charts";
import { cn } from "@/lib/cn";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const views = {
  Bookings: { values: [3.4, 5.6, 6.6, 6.5, 8, 9, 9.6, 10.5, 11.9, 11.4, 12, 14.2], ticks: ["15K", "10K", "5K", "0"], max: 15, label: "11,420 Bookings" },
  Revenue: { values: [1.1, 1.4, 1.6, 1.5, 1.9, 2.1, 2.2, 2.4, 2.6, 2.5, 2.7, 2.9], ticks: ["₹3Cr", "₹2Cr", "₹1Cr", "0"], max: 3, label: "₹2.5 Cr revenue" },
  "By Region": { values: [2, 3, 4, 4.5, 5, 6, 6.2, 6.8, 7.5, 8, 8.4, 9], ticks: ["10K", "5K", "0"], max: 10, label: "8,000 Asia trips" },
  "By Service": { values: [4, 5, 5.5, 6, 7, 7.2, 8, 8.6, 9, 9.4, 10, 11], ticks: ["12K", "6K", "0"], max: 12, label: "9,400 flights" },
} as const;

type View = keyof typeof views;

export function Performance() {
  const [view, setView] = useState<View>("Bookings");
  const v = views[view];
  return (
    <Card>
      <CardHeader
        icon={BarChart3}
        title="Business Performance"
        action={
          <button className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line px-3 text-[12.5px] font-medium hover:border-ink/25">
            Last 12 Months <ChevronDown className="size-3.5 text-muted" />
          </button>
        }
      />
      <div className="-mt-1 mb-5 flex gap-5 text-[13.5px]">
        {(Object.keys(views) as View[]).map((k) => (
          <button
            key={k}
            onClick={() => setView(k)}
            className={cn(
              "border-b-2 pb-1 font-medium transition-colors",
              k === view ? "border-brand text-brand" : "border-transparent text-muted hover:text-ink",
            )}
          >
            {k}
          </button>
        ))}
      </div>
      <LineChart
        key={view}
        labels={months}
        values={[...v.values]}
        max={v.max}
        ticks={[...v.ticks]}
        marker={9}
        height={230}
        markerLabel={
          <>
            <div className="text-[12.5px] font-semibold whitespace-nowrap">{v.label}</div>
            <div className="flex items-center justify-center gap-0.5 text-[11px] font-semibold text-ok">
              <ArrowUp className="size-3" /> 15% vs Sep
            </div>
          </>
        }
      />
    </Card>
  );
}
