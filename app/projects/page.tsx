import type { Metadata } from "next";
import SubPage from "@/components/SubPage";
import { ProjectCategoryTiles } from "@/components/Tiles";

export const metadata: Metadata = { title: "Projects", alternates: { canonical: "/projects/" } };

export default function Page() {
  return (
    <SubPage code="01" eyebrow="Engineering garage" title={<>Projects</>} intro="Choose a category to see its projects. Each project opens as a full technical report.">
      <ProjectCategoryTiles />
    </SubPage>
  );
}
