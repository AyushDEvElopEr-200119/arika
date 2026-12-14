import type { Metadata } from "next";
import { Page } from "@/components/motion/Page";
import { SettingsView } from "./SettingsView";

export const metadata: Metadata = { title: "Account settings" };

export default function SettingsPage() {
  return (
    <Page>
      <SettingsView />
    </Page>
  );
}
