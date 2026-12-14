import type { Metadata } from "next";
import { ChevronDown } from "lucide-react";
import { Page } from "@/components/motion/Page";
import { PageHeader } from "@/components/ui";
import { BookFlights } from "./BookFlights";

export const metadata: Metadata = { title: "Book Travel" };

export default function BookPage() {
  return (
    <Page>
      <PageHeader
        crumbs={<>Employee <span>/</span> Book Travel</>}
        title="Where are you flying next, Priya?"
        subtitle="Policy-aware search across Amadeus, Riya, IndiGo Direct & Akasa Direct"
        actions={
          <button className="flex items-center gap-3 rounded-2xl border border-line bg-surface px-3.5 py-2.5 text-left transition-colors hover:border-ink/25">
            <span className="grid size-9 place-items-center rounded-lg bg-night text-[12px] font-bold text-white">NT</span>
            <span className="leading-tight">
              <span className="block text-[14px] font-semibold">Nexora Technologies Pvt Ltd</span>
              <span className="block text-[12px] text-muted">Corporate · Policy v3 · Credit ₹42.6L</span>
            </span>
            <ChevronDown className="size-4 text-muted" />
          </button>
        }
      />
      <BookFlights />
    </Page>
  );
}
