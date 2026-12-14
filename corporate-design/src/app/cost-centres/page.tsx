import type { Metadata } from "next";
import { Target, TrendingUp, TriangleAlert, Wallet } from "lucide-react";
import { Page } from "@/components/motion/Page";
import { Button, PageHeader } from "@/components/ui";
import { KpiTile } from "@/components/charts";
import { PeriodTabs } from "../PeriodTabs";
import { CostCentreGrid } from "./CostCentreGrid";

export const metadata: Metadata = { title: "Cost Centres" };

export default function CostCentresPage() {
  return (
    <Page>
      <PageHeader
        crumbs={<>Corporate <span>/</span> Cost Centres</>}
        title="Cost centres & budgets"
        subtitle="FY 2026–27 · every booking is tagged to a cost centre at search time"
        actions={
          <>
            <PeriodTabs items={["FY 26–27", "Q3", "December"]} />
            <Button arrow>New cost centre</Button>
          </>
        }
      />
      <section className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <KpiTile hero icon={Target} tone="navy" label="Annual budget" value="₹7.2 Cr" sub="9 cost centres" />
        <KpiTile icon={Wallet} tone="violet" label="Spent YTD" value="₹4.6 Cr" sub="64% used" progress={64} />
        <KpiTile icon={TrendingUp} tone="green" label="Year-end forecast" value="₹7.0 Cr" sub="● 97% of budget" subTone="text-[#b26b00]" />
        <KpiTile icon={TriangleAlert} tone="red" label="At risk" value="2" sub="⚠ > 90% used" subTone="text-danger" />
      </section>
      <CostCentreGrid />
    </Page>
  );
}
