import type { Metadata } from "next";
import { Clock, CreditCard, TriangleAlert, Wallet } from "lucide-react";
import { Page } from "@/components/motion/Page";
import { Button, PageHeader } from "@/components/ui";
import { KpiTile } from "@/components/charts";
import { InvoiceLedger } from "./InvoiceLedger";

export const metadata: Metadata = { title: "Invoices & Credit" };

export default function InvoicesPage() {
  return (
    <Page>
      <PageHeader
        crumbs={<>Corporate <span>/</span> Invoices &amp; Credit</>}
        title="Invoices & credit"
        subtitle="Consolidated GST invoices, credit line and payments with Arika Travels"
        actions={
          <>
            <Button variant="outline">Download statement</Button>
            <Button arrow>Pay now</Button>
          </>
        }
      />
      <section className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <KpiTile hero icon={CreditCard} tone="navy" label="Credit limit" value="₹50L" sub="30-day terms" />
        <KpiTile icon={Wallet} tone="violet" label="Used" value="₹34L" sub="68%" progress={68} />
        <KpiTile icon={Clock} tone="amber" label="Due in 7 days" value="₹8.4L" sub="● 1 invoice" subTone="text-[#b26b00]" />
        <KpiTile icon={TriangleAlert} tone="red" label="Overdue" value="₹2.3L" sub="⚠ 4 days" subTone="text-danger" />
      </section>
      <InvoiceLedger />
    </Page>
  );
}
