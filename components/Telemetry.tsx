import { skillGroups, levelLabels } from "@/content/skills";
import type { Skill } from "@/content/types";
import { Reveal } from "./ui";

function RevLights({ level }: { level: Skill["level"] }) {
  return (
    <div className="flex items-center gap-[3px]" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => {
        const on = level != null && i < level;
        const color = i < 2 ? "bg-signal-green" : i < 4 ? "bg-racing" : "bg-signal-purple";
        return <span key={i} className={`h-2 w-3.5 ${on ? color : level == null ? "border border-dashed border-ink/20" : "bg-ink/10"}`} />;
      })}
    </div>
  );
}

function Radar({ data }: { data: { code: string; value: number | null }[] }) {
  const size = 260;
  const c = size / 2;
  const r = 100;
  const n = data.length;
  const pt = (i: number, v: number) => {
    const a = (Math.PI * 2 * i) / n - Math.PI / 2;
    return [c + Math.cos(a) * r * v, c + Math.sin(a) * r * v];
  };
  const rated = data.filter((d) => d.value != null).length;
  const poly = data.map((d, i) => pt(i, (d.value ?? 0) / 5).join(",")).join(" ");
  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="mx-auto w-full max-w-[300px]" role="img" aria-label="Average skill level per category">
      {[0.2, 0.4, 0.6, 0.8, 1].map((k) => (
        <polygon key={k} points={data.map((_, i) => pt(i, k).join(",")).join(" ")} fill="none" stroke="rgba(43,33,28,.12)" />
      ))}
      {data.map((d, i) => {
        const [x, y] = pt(i, 1);
        const [lx, ly] = pt(i, 1.17);
        return (
          <g key={d.code}>
            <line x1={c} y1={c} x2={x} y2={y} stroke="rgba(43,33,28,.12)" />
            <text x={lx} y={ly} textAnchor="middle" dominantBaseline="middle" fill={d.value == null ? "#a69585" : "#2b211c"} fontSize="10" fontFamily="var(--font-mono)">
              {d.code}
            </text>
          </g>
        );
      })}
      {rated >= 3 ? (
        <polygon points={poly} fill="rgba(212,33,15,.15)" stroke="#d4210f" strokeWidth="1.5" />
      ) : (
        <text x={c} y={c} textAnchor="middle" fill="#a69585" fontSize="9" fontFamily="var(--font-mono)">
          <tspan x={c} dy="-6">AWAITING DATA</tspan>
          <tspan x={c} dy="14">set levels in content/skills.ts</tspan>
        </text>
      )}
    </svg>
  );
}

export default function Telemetry() {
  const all = skillGroups.flatMap((g) => g.skills);
  const rated = all.filter((s) => s.level != null);
  const radar = skillGroups.map((g) => {
    const r = g.skills.filter((s) => s.level != null);
    return { code: g.code, value: r.length ? r.reduce((a, s) => a + (s.level ?? 0), 0) / r.length : null };
  });
  const maxCount = Math.max(...skillGroups.map((g) => g.skills.length));

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Overview console */}
      <Reveal className="panel ticks flex flex-col self-start lg:col-span-4">
        <div className="flex items-center justify-between border-b border-ink/10 px-5 py-3">
          <span className="label text-paper">Telemetry overview</span>
          <span className="font-mono text-[10px] text-silver">CH-{skillGroups.length}</span>
        </div>
        <div className="grid grid-cols-3 divide-x divide-ink/10 border-b border-ink/10 text-center">
          {[
            ["Channels", skillGroups.length],
            ["Skills", all.length],
            rated.length ? ["Rated", rated.length] : ["Languages", skillGroups.find((g) => g.id === "languages")?.skills.length ?? 0],
          ].map(([k, v]) => (
            <div key={k} className="py-4">
              <div className="font-display text-3xl font-bold tabular-nums">{String(v).padStart(2, "0")}</div>
              <div className="label text-[10px]">{k}</div>
            </div>
          ))}
        </div>
        {rated.length > 0 && radar.filter((r) => r.value != null).length >= 3 && (
          <div className="p-5">
            <Radar data={radar} />
          </div>
        )}
        <div className="mt-auto border-t border-ink/10 p-5">
          <div className="label mb-3 text-[10px]">Skills per channel</div>
          <ul className="space-y-2">
            {skillGroups.map((g) => (
              <li key={g.id} className="grid grid-cols-[36px_1fr_20px] items-center gap-2 font-mono text-[10px]">
                <span className="text-silver">{g.code}</span>
                <span className="h-1.5 bg-ink/5">
                  <span className="block h-full bg-paper/60" style={{ width: `${(g.skills.length / maxCount) * 100}%` }} />
                </span>
                <span className="text-right tabular-nums text-paper">{g.skills.length}</span>
              </li>
            ))}
          </ul>
          <div className={`mt-5 flex-wrap gap-x-3 gap-y-1 border-t border-ink/10 pt-4 font-mono text-[9px] uppercase tracking-wider text-silver ${rated.length ? "flex" : "hidden"}`}>
            {levelLabels.map((l, i) => (
              <span key={l}>
                <span className="text-paper">{i + 1}</span> {l}
              </span>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="grid gap-px border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:col-span-8 xl:grid-cols-2">
        {skillGroups.map((g, gi) => (
          <Reveal key={g.id} delay={(gi % 2) * 70} className={`bg-carbon-900 p-5 transition hover:bg-carbon-850 ${skillGroups.length % 2 && gi === skillGroups.length - 1 ? "sm:col-span-2" : ""}`}>
            <div className="mb-1 flex items-center justify-between">
              <h3 className="font-display text-xl font-bold uppercase tracking-wide">{g.title}</h3>
              <span className="border border-racing/50 px-1.5 py-0.5 font-mono text-[10px] text-racing">{g.code}</span>
            </div>
            <p className="mb-4 text-xs text-silver">{g.description}</p>
            <ul className="divide-y divide-ink/5">
              {g.skills.map((s) => (
                <li key={s.name} className="flex items-center justify-between gap-3 py-2">
                  <span className="min-w-0 text-sm text-paper/90">
                    {s.name}
                    {s.note && <span className="ml-2 font-mono text-[10px] text-silver">{s.note}</span>}
                  </span>
                  <span className="flex shrink-0 items-center gap-2" title={s.level ? levelLabels[s.level - 1] : "Not rated"}>
                    {s.level != null && (
                      <>
                        <RevLights level={s.level} />
                        <span className="w-8 text-right font-mono text-[10px] text-silver">L{s.level}</span>
                      </>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
