import Hero from "@/components/Hero";
import About from "@/components/About";
import Garage from "@/components/Garage";
import RaceHistory from "@/components/RaceHistory";
import Telemetry from "@/components/Telemetry";
import CareerRecord from "@/components/CareerRecord";
import TeamRadio from "@/components/TeamRadio";
import { SectionHeader } from "@/components/primitives";

export default function Home() {
  return (
    <>
      <Hero />
      <About />

      <section id="garage" className="border-t border-ink/10 bg-carbon-950 py-24 md:py-32">
        <div className="container-x">
          <SectionHeader
            code="02"
            eyebrow="Engineering garage"
            title={<>Projects &<br />technical files</>}
            intro="Research and analytical projects — each documented like a technical report. Filter by category or search."
          />
          <Garage />
        </div>
      </section>

      <section id="history" className="border-t border-ink/10 py-24 md:py-32">
        <div className="container-x">
          <SectionHeader
            code="03"
            eyebrow="Race history"
            title={<>Experience<br />calendar</>}
            intro="Teaching, an Erasmus+ exchange, volunteering and an internship — every round of the season so far."
          />
          <RaceHistory />
        </div>
      </section>

      <section id="telemetry" className="relative border-t border-ink/10 bg-carbon-950 py-24 md:py-32">
        <div className="container-x">
          <SectionHeader
            code="04"
            eyebrow="Technical telemetry"
            title={<>Skills<br />dashboard</>}
            intro="Skills grouped by channel. Ratings are self-assessed and only shown where I have set them."
          />
          <Telemetry />
        </div>
      </section>

      <section id="record" className="border-t border-ink/10 py-24 md:py-32">
        <div className="container-x">
          <SectionHeader
            code="05"
            eyebrow="Career record"
            title={<>Education &<br />certifications</>}
            intro="Degrees, publication and certifications."
          />
          <CareerRecord />
        </div>
      </section>

      <section id="radio" className="relative overflow-hidden border-t border-ink/10 py-24 md:py-32">
        <div className="absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-racing/10 blur-[120px]" aria-hidden />
        <div className="container-x relative">
          <SectionHeader
            code="06"
            eyebrow="Team radio"
            title={<>Let&apos;s get on<br />the same grid</>}
            intro="Open to internships, graduate programmes and research collaborations in engineering, logistics and supply chain. Radio check — I usually reply within a few days."
          />
          <TeamRadio />
        </div>
      </section>
    </>
  );
}
