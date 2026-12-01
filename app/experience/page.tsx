import type { Metadata } from "next";
import RaceHistory from "@/components/RaceHistory";
import SubPage from "@/components/SubPage";

export const metadata: Metadata = { title: "Experience", alternates: { canonical: "/experience/" } };

export default function Page() {
  return (
    <SubPage code="03" eyebrow="Race history" title={<>Experience</>} intro="Conference, teaching, Erasmus+ exchange, volunteering and internship — newest first. Click a round to see the details.">
      <RaceHistory />
    </SubPage>
  );
}
