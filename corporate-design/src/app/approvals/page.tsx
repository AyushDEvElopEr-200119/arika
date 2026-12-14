import type { Metadata } from "next";
import { Page } from "@/components/motion/Page";
import { ApprovalDesk } from "./ApprovalDesk";

export const metadata: Metadata = { title: "Approvals" };

export default function ApprovalsPage() {
  return (
    <Page>
      <ApprovalDesk />
    </Page>
  );
}
