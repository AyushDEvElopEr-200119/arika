import type { Metadata } from "next";
import { Page } from "@/components/motion/Page";
import { PolicyEditor } from "./PolicyEditor";

export const metadata: Metadata = { title: "Travel Policy" };

export default function PolicyPage() {
  return (
    <Page>
      <PolicyEditor />
    </Page>
  );
}
