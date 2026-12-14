import type { Metadata } from "next";
import { Page } from "@/components/motion/Page";
import { ProfileView } from "./ProfileView";

export const metadata: Metadata = { title: "My profile" };

export default function ProfilePage() {
  return (
    <Page>
      <ProfileView />
    </Page>
  );
}
