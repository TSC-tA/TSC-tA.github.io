import { ArrowDown, Download, ChevronRight } from "lucide-react";
import { profile } from "@/content/profile";
import DegreeCircuit from "./DegreeCircuit";

function StatusPanel() {
  const d = profile.degree;
  const rows = [
    ...profile.status,
    { label: "Thematic area", value: profile.thematicArea, tone: "red" as const },
  ];
  return (
    <div className="panel ticks">
      <div className="flex items-center justify-between border-b border-ink/10 px-4 py-2.5">
        <span className="label text-[10px]">Live status</span>
        <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-signal-green">
          <span className="h-1.5 w-1.5 animate-blink rounded-full bg-signal-green" /> Online
        </span>
      </div>
      <dl className="divide-y divide-ink/5">
        {rows.map((s) => (
          <div key={s.label} className="grid grid-cols-[110px_1fr] gap-3 px-4 py-2.5 sm:grid-cols-[130px_1fr]">
            <dt className="font-mono text-[10px] uppercase tracking-wider text-silver">{s.label}</dt>
            <dd className={`font-mono text-[11px] uppercase tracking-wide ${s.tone === "green" ? "text-signal-green" : s.tone === "red" ? "text-racing" : "text-paper"}`}>{s.value}</dd>
          </div>
        ))}
        <div className="grid grid-cols-[110px_1fr] items-center gap-3 px-4 py-2.5 sm:grid-cols-[130px_1fr]">
          <dt className="font-mono text-[10px] uppercase tracking-wider text-silver">Degree progress</dt>
          <dd>
            <div className="flex gap-1" aria-hidden>
              {Array.from({ length: d.totalSemesters }).map((_, i) => (
                <span
                  key={i}
                  className={`h-2 flex-1 ${i < d.completedSemesters ? "bg-paper" : i === d.currentSemester - 1 ? "animate-blink bg-racing" : "border border-dashed border-silver-600"}`}
                />
              ))}
            </div>
            <span className="mt-1.5 block font-mono text-[11px] uppercase tracking-wide text-paper">
              Semester {d.currentSemester} of {d.totalSemesters} · {d.completedSemesters} completed
            </span>
          </dd>
        </div>
      </dl>
    </div>
  );
}

export default function Hero() {
  const sectors = profile.headline.split("|").map((s) => s.trim());
  const d = profile.degree;
  const toGo = d.totalSemesters - d.completedSemesters;
  return (
    <section id="grid" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-16">
      <div className="grid-bg absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_60%_40%,black_30%,transparent_75%)]" aria-hidden />
      <div className="absolute -right-40 top-1/4 -z-10 h-[520px] w-[520px] rounded-full bg-racing/10 blur-[120px]" aria-hidden />
      <div className="absolute -left-40 bottom-0 -z-10 h-[420px] w-[420px] rounded-full bg-[#f0b37e]/25 blur-[120px]" aria-hidden />

      <div className="container-x grid flex-1 items-center gap-10 py-10 lg:grid-cols-12 lg:gap-8 lg:py-16">
        <div className="lg:col-span-7">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="label">Portfolio · Car {profile.number}</span>
            <span className="h-px w-12 bg-racing" />
            <span className="label text-paper">{profile.location}</span>
          </div>
          <h1 className="font-display font-extrabold uppercase leading-[0.84] tracking-tight">
            <span className="block text-[clamp(3.5rem,11vw,9.5rem)]">{profile.firstName}</span>
            <span className="block text-[clamp(3.5rem,11vw,9.5rem)] italic text-transparent [-webkit-text-stroke:1.5px_#2b211c]">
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
          <p className="mt-5 max-w-xl text-base leading-relaxed text-silver-300 sm:text-lg">{profile.intro}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#garage" className="btn-primary">
              Explore my portfolio <ChevronRight size={16} />
            </a>
            <a href={profile.cvUrl} download className="btn-ghost">
              <Download size={16} /> Download CV
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-5">
          <div className="relative">
            <div className="mb-2 flex items-center justify-between gap-4">
              <span className="label text-[10px]">Fig. 00 — Degree circuit</span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-racing">
                Lap {String(d.currentSemester).padStart(2, "0")} / {String(d.totalSemesters).padStart(2, "0")} · {toGo} to go
              </span>
            </div>
            <DegreeCircuit completed={d.completedSemesters} current={d.currentSemester} total={d.totalSemesters} />
          </div>
          <StatusPanel />
        </div>
      </div>

      {/* sector strip */}
      <div className="border-t border-ink/10 bg-carbon-950/70">
        <div className="container-x grid grid-cols-3 divide-x divide-ink/10">
          {sectors.map((s, i) => (
            <div key={s} className="relative overflow-hidden py-4 pl-3 first:pl-0 sm:pl-6">
              <div className="font-mono text-[10px] uppercase tracking-telemetry text-silver">Sector {i + 1}</div>
              <div className="mt-1 font-display text-sm font-semibold uppercase tracking-wider sm:text-lg">{s}</div>
              <div className="mt-3 h-[3px] w-full overflow-hidden bg-ink/10">
                <div className="h-full w-1/3 animate-scan bg-racing" style={{ animationDelay: `${i * 0.5}s` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <a href="#driver" className="absolute bottom-24 right-6 hidden flex-col items-center gap-2 text-silver transition hover:text-paper lg:flex" aria-label="Scroll to profile">
        <span className="font-mono text-[10px] uppercase tracking-telemetry [writing-mode:vertical-rl]">Scroll</span>
        <ArrowDown size={14} />
      </a>
    </section>
  );
}
