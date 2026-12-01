import Link from "next/link";
import { Download, ChevronRight } from "lucide-react";
import { profile } from "@/content/profile";
import DegreeCircuit from "./DegreeCircuit";

export default function Hero() {
  const sectors = profile.headline.split("|").map((s) => s.trim());
  const d = profile.degree;
  return (
    <section className="relative isolate overflow-hidden pb-16 pt-28 md:pb-20 md:pt-32">
      <div className="grid-bg absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_60%_40%,black_30%,transparent_75%)]" aria-hidden />
      <div className="absolute -right-40 top-1/4 -z-10 h-[520px] w-[520px] rounded-full bg-racing/10 blur-[120px]" aria-hidden />
      <div className="absolute -left-40 bottom-0 -z-10 h-[420px] w-[420px] rounded-full bg-[#f0b37e]/25 blur-[120px]" aria-hidden />

      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <p className="label mb-6">{profile.location}</p>
          <h1 className="font-badge uppercase leading-[1.02]">
            <span className="block text-[clamp(2.1rem,7.4vw,5.6rem)]">{profile.firstName}</span>
            <span className="block text-[clamp(2.1rem,7.4vw,5.6rem)] italic text-transparent [-webkit-text-stroke:1.5px_#2b211c]">
              {profile.lastName}
              <span className="not-italic text-racing [-webkit-text-stroke:0]">.</span>
            </span>
          </h1>
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-xl font-semibold uppercase tracking-[0.16em] text-paper sm:text-2xl">
            {sectors.map((s, i) => (
              <span key={s} className="flex items-center gap-3">
                {i > 0 && <span className="h-4 w-[2px] skew-x-[-14deg] bg-racing" aria-hidden />}
                {s}
              </span>
            ))}
          </p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-silver-300">{profile.intro}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/projects" className="btn-primary">
              See my projects <ChevronRight size={16} />
            </Link>
            <a href={profile.cvUrl} download className="btn-ghost">
              <Download size={16} /> Download CV
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="mb-2 flex items-center justify-between gap-4">
            <span className="label text-[10px]">My degree as a circuit</span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-racing">
              Lap {String(d.currentSemester).padStart(2, "0")} / {String(d.totalSemesters).padStart(2, "0")}
            </span>
          </div>
          <DegreeCircuit completed={d.completedSemesters} current={d.currentSemester} total={d.totalSemesters} />
          <div className="mt-4 grid grid-cols-2 gap-px border border-ink/10 bg-ink/10">
            <div className="bg-carbon-850 px-4 py-3">
              <div className="label text-[10px]">Degree</div>
              <div className="mt-1 text-sm font-semibold">Semester {d.currentSemester} of {d.totalSemesters}</div>
            </div>
            <div className="bg-carbon-850 px-4 py-3">
              <div className="label text-[10px]">Thematic area</div>
              <div className="mt-1 text-sm font-semibold text-racing">{profile.thematicArea}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
