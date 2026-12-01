import type { Metadata } from "next";
import Telemetry from "@/components/Telemetry";
import SubPage from "@/components/SubPage";

export const metadata: Metadata = { title: "Skills", alternates: { canonical: "/skills/" } };

export default function Page() {
  return (
    <SubPage code="04" eyebrow="Technical telemetry" title={<>Skills</>} intro="Grouped by area — research and management first.">
      <Telemetry />
    </SubPage>
  );
}
