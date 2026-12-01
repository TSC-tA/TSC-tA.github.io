import { ArrowDown, Download, ChevronRight } from "lucide-react";
import { profile } from "@/content/profile";

const TRACK =
  "M 80 300 L 300 300 C 340 300 350 290 360 270 L 400 190 C 410 170 430 160 450 160 L 520 160 C 545 160 555 140 545 120 L 520 80 C 510 62 490 60 470 70 L 330 140 C 310 150 290 145 280 130 L 240 70 C 230 55 210 50 195 60 L 90 130 C 70 145 60 165 60 190 L 60 280 C 60 292 68 300 80 300 Z";

const turns: [number, number, string][] = [
  [352, 282, "1"],
  [418, 168, "2"],
  [548, 142, "3"],
  [492, 62, "4"],
  [296, 146, "5"],
  [214, 52, "6"],
  [70, 150, "7"],
];

function Circuit() {
  return (
    <svg viewBox="0 0 600 360" className="h-auto w-full" role="img" aria-label="Animated circuit schematic">
      <defs>
        <pattern id="chq" width="6" height="6" patternUnits="userSpaceOnUse">
          <rect width="3" height="3" fill="#f2f1ec" />
          <rect x="3" y="3" width="3" height="3" fill="#f2f1ec" />
        </pattern>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* dimension lines */}
      <g stroke="rgba(201,206,212,.25)" strokeWidth="1" fill="none" fontFamily="var(--font-mono)" fontSize="9">
        <line x1="60" y1="338" x2="560" y2="338" />
        <line x1="60" y1="332" x2="60" y2="344" />
        <line x1="560" y1="332" x2="560" y2="344" />
        <line x1="580" y1="56" x2="580" y2="300" />
        <line x1="574" y1="56" x2="586" y2="56" />
        <line x1="574" y1="300" x2="586" y2="300" />
      </g>
      <text x="310" y="354" textAnchor="middle" fill="#6b727c" fontFamily="var(--font-mono)" fontSize="9" letterSpacing="2">CIRCUIT SCHEMATIC · NOT TO SCALE</text>

      <path id="track" d={TRACK} fill="none" stroke="#22262d" strokeWidth="16" strokeLinejoin="round" />
      <path d={TRACK} fill="none" stroke="rgba(242,241,236,.35)" strokeWidth="17" strokeLinejoin="round" strokeDasharray="0" style={{ mixBlendMode: "overlay" }} />
      <path d={TRACK} fill="none" stroke="#171a1f" strokeWidth="14" strokeLinejoin="round" />
      {/* sector overlay */}
      <path d={TRACK} pathLength={100} fill="none" stroke="#e10600" strokeWidth="2" className="draw-in" />
      <path d={TRACK} pathLength={100} fill="none" stroke="rgba(242,241,236,.5)" strokeWidth="1" strokeDasharray="0.6 1.4" />

      {/* start/finish */}
      <rect x="196" y="292" width="6" height="16" fill="url(#chq)" />
      <text x="199" y="322" textAnchor="middle" fill="#a7adb5" fontFamily="var(--font-mono)" fontSize="9">S/F</text>

      {/* sector markers */}
      {[
        [400, 190, "S1"],
        [470, 70, "S2"],
        [90, 130, "S3"],
      ].map(([x, y, s]) => (
        <g key={s as string}>
          <circle cx={x as number} cy={y as number} r="4" fill="#0d0f12" stroke="#f2f1ec" strokeWidth="1.5" />
          <text x={(x as number) + 10} y={(y as number) - 8} fill="#f2f1ec" fontFamily="var(--font-mono)" fontSize="10" fontWeight="500">
            {s}
          </text>
        </g>
      ))}
      {turns.map(([x, y, t]) => (
        <text key={t} x={x} y={y} fill="#6b727c" fontFamily="var(--font-mono)" fontSize="8" textAnchor="middle">
          T{t}
        </text>
      ))}

      {/* car */}
      <g filter="url(#glow)">
        <circle r="5" fill="#e10600">
          <animateMotion dur="14s" repeatCount="indefinite" rotate="auto">
            <mpath href="#track" />
          </animateMotion>
        </circle>
      </g>
      <circle r="3" fill="#a7adb5" opacity=".7">
        <animateMotion dur="14s" begin="-1.1s" repeatCount="indefinite">
          <mpath href="#track" />
        </animateMotion>
      </circle>
    </svg>
  );
}

function StatusPanel() {
  return (
    <div className="panel ticks">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <span className="label text-[10px]">Live status</span>
        <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-signal-green">
          <span className="h-1.5 w-1.5 animate-blink rounded-full bg-signal-green" /> Online
        </span>
      </div>
      <dl className="divide-y divide-white/5">
        {profile.status.map((s) => (
          <div key={s.label} className="grid grid-cols-[110px_1fr] gap-3 px-4 py-2.5 sm:grid-cols-[130px_1fr]">
            <dt className="font-mono text-[10px] uppercase tracking-wider text-silver">{s.label}</dt>
            <dd className={`font-mono text-[11px] uppercase tracking-wide ${s.tone === "green" ? "text-signal-green" : "text-paper"}`}>{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function Hero() {
  const sectors = profile.headline.split("|").map((s) => s.trim());
  return (
    <section id="grid" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-16">
      <div className="grid-bg absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_60%_40%,black_30%,transparent_75%)]" aria-hidden />
      <div className="absolute -right-40 top-1/4 -z-10 h-[520px] w-[520px] rounded-full bg-racing/10 blur-[120px]" aria-hidden />
      <div className="absolute left-0 top-16 -z-10 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" aria-hidden />

      <div className="container-x grid flex-1 items-center gap-10 py-10 lg:grid-cols-12 lg:gap-8 lg:py-16">
        <div className="lg:col-span-7">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="label">Portfolio · Grid position {profile.number}</span>
            <span className="h-px w-12 bg-racing" />
            <span className="label text-paper">{profile.location}</span>
          </div>
          <h1 className="font-display font-extrabold uppercase leading-[0.84] tracking-tight">
            <span className="block text-[clamp(3.5rem,11vw,9.5rem)]">{profile.firstName}</span>
            <span className="block text-[clamp(3.5rem,11vw,9.5rem)] italic text-transparent [-webkit-text-stroke:1.5px_#f2f1ec]">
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
            <div className="mb-2 flex items-center justify-between">
              <span className="label text-[10px]">Fig. 00 — Home circuit</span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-silver">Lap 01 · Sector live</span>
            </div>
            <Circuit />
          </div>
          <StatusPanel />
        </div>
      </div>

      {/* sector strip */}
      <div className="border-t border-white/10 bg-carbon-950/60">
        <div className="container-x grid grid-cols-3 divide-x divide-white/10">
          {sectors.map((s, i) => (
            <div key={s} className="relative overflow-hidden py-4 pl-3 first:pl-0 sm:pl-6">
              <div className="font-mono text-[10px] uppercase tracking-telemetry text-silver">Sector {i + 1}</div>
              <div className="mt-1 font-display text-sm font-semibold uppercase tracking-wider sm:text-lg">{s}</div>
              <div className="mt-3 h-[3px] w-full overflow-hidden bg-white/10">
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
