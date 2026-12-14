import type { Metadata } from "next";
import { CircleCheck, Plane, TriangleAlert, Users } from "lucide-react";
import { Page } from "@/components/motion/Page";
import { Button, PageHeader } from "@/components/ui";
import { KpiTile } from "@/components/charts";
import { TravellerDirectory } from "./TravellerDirectory";

export const metadata: Metadata = { title: "Travellers" };

export default function TravellersPage() {
  return (
    <Page>
      <PageHeader
        crumbs={<>Corporate <span>/</span> Travellers</>}
        title="Travellers"
        subtitle="412 employees · synced from HRMS every night at 02:00"
        actions={
          <>
            <Button variant="outline">Import CSV</Button>
            <Button arrow>Add traveller</Button>
          </>
        }
      />
      <section className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <KpiTile hero icon={Users} tone="navy" label="Active travellers" value="412" sub="+18 this month" />
        <KpiTile icon={Plane} tone="violet" label="Travelling now" value="23" sub="● 6 international" subTone="text-brand" />
        <KpiTile icon={CircleCheck} tone="green" label="Profiles complete" value="88%" sub="● 49 missing docs" subTone="text-[#b26b00]" />
        <KpiTile icon={TriangleAlert} tone="red" label="Passports expiring" value="7" sub="⚠ within 6 months" subTone="text-danger" />
      </section>
      <TravellerDirectory />
    </Page>
  );
}
