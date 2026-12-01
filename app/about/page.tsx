import type { Metadata } from "next";
import About from "@/components/About";
import SubPage from "@/components/SubPage";

export const metadata: Metadata = { title: "About Me", alternates: { canonical: "/about/" } };

export default function Page() {
  return (
    <SubPage code="02" eyebrow="Driver profile" title={<>About me</>} intro="Background, thematic area, interests and where I am heading next.">
      <About />
    </SubPage>
  );
}
