import type { Metadata } from "next";
import { Page } from "@/components/motion/Page";
import { PageHeader } from "@/components/ui";
import { Segmented } from "@/components/Segmented";
import { ApprovalsDesk } from "./ApprovalsDesk";

export const metadata: Metadata = { title: "Approvals desk" };

export default function ApprovalsPage() {
  return (
    <Page>
      <PageHeader
        crumbs={<>Supervision <span>/</span> Approvals Desk</>}
        title="Approvals desk"
        subtitle="Maker-checker for high-impact actions — refunds, credit, fare overrides and supplier payments"
        actions={
          <Segmented
            items={[
              { label: "All", count: 13 },
              { label: "Refunds", count: 6 },
              { label: "Credit", count: 3 },
              { label: "Overrides", count: 4 },
            ]}
          />
        }
      />
      <ApprovalsDesk />
    </Page>
  );
}
