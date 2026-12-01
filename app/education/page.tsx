import type { Metadata } from "next";
import CareerRecord from "@/components/CareerRecord";
import SubPage from "@/components/SubPage";

export const metadata: Metadata = { title: "Education & Certifications", alternates: { canonical: "/education/" } };

export default function Page() {
  return (
    <SubPage code="05" eyebrow="Career record" title={<>Education &amp; certifications</>} intro="Degree, conference presentation, publication and certifications — with documents to view or download.">
      <CareerRecord />
    </SubPage>
  );
}
