import type { Metadata } from "next";
import Link from "next/link";
import { Page } from "@/components/motion/Page";
import { Button, PageHeader } from "@/components/ui";
import { RequestsDesk } from "./RequestsDesk";

export const metadata: Metadata = { title: "My Requests" };

const stats = [
  { label: "Pending", value: "2", sub: "avg 5h to approve" },
  { label: "Approved · FY", value: "14", sub: "₹6.2L total" },
  { label: "Rejected", value: "1", sub: "fare above cap" },
  { label: "Drafts", value: "1", sub: "not submitted" },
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
      
      <section data-reveal className="hero-blue grid grid-cols-2 gap-y-5 rounded-[22px] px-8 py-6 shadow-[0_24px_48px_-28px_rgba(27,52,148,0.9)] xl:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} className={i > 0 ? "xl:border-l xl:border-white/20 xl:pl-7" : ""}>
            <div className="text-[12px] font-medium tracking-[0.1em] text-white/80 uppercase">{s.label}</div>
            <div data-num className="mt-3 text-[34px] leading-none font-semibold tabular">{s.value}</div>
            <div className="mt-3 text-[13px] text-white/75">{s.sub}</div>
          </div>
        ))}
      </section>
      <RequestsDesk />
    </Page>
  );
}
