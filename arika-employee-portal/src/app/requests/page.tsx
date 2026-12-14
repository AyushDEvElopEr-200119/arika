import type { Metadata } from "next";
import Link from "next/link";
import { CircleCheck, Clock, PenLine, X, type LucideIcon } from "lucide-react";
import { Page } from "@/components/motion/Page";
import { Button, Card, IconTile, PageHeader } from "@/components/ui";
import type { Tone } from "@/lib/tones";
import { RequestsDesk } from "./RequestsDesk";

export const metadata: Metadata = { title: "My Requests" };

const stats: { icon: LucideIcon; tone: Tone; label: string; value: string; sub: string }[] = [
  { icon: Clock, tone: "amber", label: "Pending", value: "2", sub: "avg 5h to approve" },
  { icon: CircleCheck, tone: "green", label: "Approved · FY", value: "14", sub: "₹6.2L total" },
  { icon: X, tone: "red", label: "Rejected", value: "1", sub: "fare above cap" },
  { icon: PenLine, tone: "slate", label: "Drafts", value: "1", sub: "not submitted" },
];

export default function RequestsPage() {
  return (
    <Page>
      <PageHeader
        crumbs={<>Employee <span>/</span> My Requests</>}
        title="My requests"
        subtitle="Track every trip request through your approval chain"
        actions={
          <Link href="/book">
            <Button arrow>New request</Button>
          </Link>
        }
      />
      <section className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} className="px-5 py-5">
            <div className="flex items-center gap-3">
              <IconTile icon={s.icon} tone={s.tone} />
              <span className="text-[13.5px] text-muted">{s.label}</span>
            </div>
            <div className="mt-4 flex items-baseline gap-2.5">
              <span data-num className="text-[28px] leading-none font-bold tabular">{s.value}</span>
              <span className="text-[12px] text-muted">{s.sub}</span>
            </div>
          </Card>
        ))}
      </section>
      <RequestsDesk />
    </Page>
  );
}
