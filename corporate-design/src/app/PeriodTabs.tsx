"use client";

import { Segmented } from "@/components/Segmented";

/** Small client wrapper so server pages can drop in a period switcher. */
export function PeriodTabs({ items = ["This month", "Quarter", "FY 26–27"] }: { items?: string[] }) {
  return <Segmented items={items.map((label) => ({ label }))} />;
}
