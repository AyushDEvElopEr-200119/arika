import type { Metadata } from "next";
import { Page } from "@/components/motion/Page";
import { ReportsStudio } from "./ReportsStudio";

export const metadata: Metadata = { title: "Reports" };

export default function ReportsPage() {
  return (
    <Page>
      <ReportsStudio />
    </Page>
  );
}
