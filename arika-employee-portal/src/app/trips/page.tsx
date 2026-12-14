import type { Metadata } from "next";
import { Page } from "@/components/motion/Page";
import { MyTrips } from "./MyTrips";

export const metadata: Metadata = { title: "My Trips" };

export default function TripsPage() {
  return (
    <Page>
      <MyTrips />
    </Page>
  );
}
