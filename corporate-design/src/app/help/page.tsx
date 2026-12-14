import type { Metadata } from "next";
import { Page } from "@/components/motion/Page";
import { HelpCentre } from "./HelpCentre";

export const metadata: Metadata = { title: "Help & support" };

export default function HelpPage() {
  return (
    <Page>
      <HelpCentre />
    </Page>
  );
}
