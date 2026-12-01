import type { Metadata } from "next";
import TeamRadio from "@/components/TeamRadio";
import SubPage from "@/components/SubPage";

export const metadata: Metadata = { title: "Contact", alternates: { canonical: "/contact/" } };

export default function Page() {
  return (
    <SubPage code="06" eyebrow="Team radio" title={<>Let&apos;s get on the same grid</>} intro="Open to internships and research opportunities in engineering, logistics and supply chain.">
      <TeamRadio />
    </SubPage>
  );
}
