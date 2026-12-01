"use client";

import { useEffect, useMemo, useState } from "react";
import { Play, Pause, Plane, Truck, SkipBack, SkipForward } from "lucide-react";
import { cx } from "@/lib/site";

export type MapPoint = { id: string; name: string; country: string; region: "Europe" | "Flyaway"; x: number; y: number; round: number };
export type Leg = { from: string; to: string; fromName: string; toName: string; km: number; mode: "air" | "road"; d: string };

type Props = { land: string; graticule: string; sphere: string; points: MapPoint[]; legs: Leg[]; width: number; height: number };

const fmt = (n: number) => n.toLocaleString("en-US");

export default function GridOps({ land, graticule, sphere, points, legs, width, height }: Props) {
  // selected = index of leg (leg i goes from stop i to stop i+1)
  const [sel, setSel] = useState(0);
  const [playing, setPlaying] = useState(false);
  const total = useMemo(() => legs.reduce((a, l) => a + l.km, 0), [legs]);
  const max = useMemo(() => Math.max(...legs.map((l) => l.km)), [legs]);
  const longest = legs.find((l) => l.km === max)!;
  const roadKm = legs.filter((l) => l.mode === "road").reduce((a, l) => a + l.km, 0);
  const rounds = points.length - 1;
  const europe = points.filter((p) => p.region === "Europe" && p.id !== "base").length;

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setSel((s) => (s + 1) % legs.length), 1400);
    return () => clearInterval(t);
  }, [playing, legs.length]);

  const leg = legs[sel];
  const cumulative = legs.slice(0, sel + 1).reduce((a, l) => a + l.km, 0);
  const pointById = (id: string) => points.find((p) => p.id === id)!;
  const from = pointById(leg.from);
  const to = pointById(leg.to);

  return (
    <div className="border border-white/10 bg-carbon-950/70">
      {/* top bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="label text-paper">Fig. 06.1 — Season logistics control tower</span>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={() => setSel((s) => (s - 1 + legs.length) % legs.length)} className="grid h-8 w-8 place-items-center border border-white/15 hover:border-white/40" aria-label="Previous leg">
            <SkipBack size={14} />
          </button>
          <button onClick={() => setPlaying((p) => !p)} className={cx("flex h-8 items-center gap-2 border px-3 font-mono text-[11px] uppercase tracking-wider", playing ? "border-racing bg-racing text-white" : "border-white/15 hover:border-white/40")} aria-pressed={playing}>
            {playing ? <Pause size={13} /> : <Play size={13} />} {playing ? "Pause" : "Run season"}
          </button>
          <button onClick={() => setSel((s) => (s + 1) % legs.length)} className="grid h-8 w-8 place-items-center border border-white/15 hover:border-white/40" aria-label="Next leg">
            <SkipForward size={14} />
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12">
        {/* Map */}
        <div className="relative border-b border-white/10 lg:col-span-8 lg:border-b-0 lg:border-r">
          <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full" role="img" aria-label="World map with the season's race locations and freight legs">
            <path d={sphere} fill="#070d1a" />
            <path d={graticule} fill="none" stroke="rgba(201,206,212,.06)" strokeWidth=".6" />
            <path d={land} fill="#1a2436" stroke="rgba(201,206,212,.18)" strokeWidth=".5" />
            {legs.map((l, i) => (
              <path
                key={i}
                d={l.d}
                fill="none"
                stroke={i === sel ? "#e10600" : l.mode === "road" ? "rgba(242,241,236,.28)" : "rgba(167,173,181,.22)"}
                strokeWidth={i === sel ? 2.2 : 0.9}
                strokeDasharray={l.mode === "road" ? "0" : "3 3"}
                className="cursor-pointer transition-[stroke]"
                onClick={() => setSel(i)}
              />
            ))}
            {points.map((p) => {
              const active = p.id === leg.from || p.id === leg.to;
              const isBase = p.id === "base";
              return (
                <g key={p.id} className="cursor-pointer" onClick={() => setSel((p.round - 1 + legs.length) % legs.length)}>
                  <circle cx={p.x} cy={p.y} r={10} fill="transparent" />
                  {isBase ? (
                    <rect x={p.x - 4} y={p.y - 4} width={8} height={8} fill="#f2f1ec" stroke="#e10600" strokeWidth="1.5" />
                  ) : (
                    <circle cx={p.x} cy={p.y} r={active ? 4.5 : 2.6} fill={active ? "#e10600" : p.region === "Europe" ? "#f2f1ec" : "#a7adb5"} stroke="#070d1a" strokeWidth="1" />
                  )}
                  {active && (
                    <circle cx={p.x} cy={p.y} r="6" fill="none" stroke="#e10600" strokeWidth="1">
                      <animate attributeName="r" from="5" to="16" dur="1.4s" repeatCount="indefinite" />
                      <animate attributeName="opacity" from="1" to="0" dur="1.4s" repeatCount="indefinite" />
                    </circle>
                  )}
                </g>
              );
            })}
            <text x={to.x + 9} y={to.y - 8} fill="#f2f1ec" fontSize="12" fontFamily="var(--font-mono)" style={{ paintOrder: "stroke" }} stroke="#070d1a" strokeWidth="3">
              {to.id === "base" ? "BASE" : `R${String(to.round).padStart(2, "0")} ${to.name.toUpperCase()}`}
            </text>
          </svg>
          <div className="absolute bottom-3 left-3 flex flex-wrap gap-3 font-mono text-[10px] uppercase tracking-wider text-silver">
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 bg-paper" /> Europe</span>
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-silver" /> Flyaway</span>
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 border border-racing bg-paper" /> Base</span>
          </div>
        </div>

        {/* Leg readout */}
        <div className="flex flex-col lg:col-span-4" aria-live="polite">
          <div className="border-b border-white/10 p-5">
            <div className="label mb-2 text-[10px]">Leg {String(sel + 1).padStart(2, "0")} / {legs.length}</div>
            <div className="font-display text-2xl font-bold uppercase leading-tight">
              {from.id === "base" ? "Factory" : from.name} <span className="text-racing">→</span> {to.id === "base" ? "Factory" : to.name}
            </div>
            <div className="mt-1 text-xs text-silver">{from.country} → {to.country}</div>
          </div>
          <dl className="grid grid-cols-2 border-b border-white/10">
            <div className="border-r border-white/10 p-5">
              <dt className="label text-[10px]">Great-circle</dt>
              <dd className="mt-1 font-display text-3xl font-bold tabular-nums">{fmt(leg.km)}<span className="ml-1 text-sm text-silver">km</span></dd>
            </div>
            <div className="p-5">
              <dt className="label text-[10px]">Likely mode</dt>
              <dd className={cx("mt-2 flex items-center gap-2 font-mono text-sm uppercase", leg.mode === "air" ? "text-racing" : "text-paper")}>
                {leg.mode === "air" ? <Plane size={16} /> : <Truck size={16} />} {leg.mode === "air" ? "Air freight" : "Road freight"}
              </dd>
            </div>
            <div className="col-span-2 border-t border-white/10 p-5">
              <dt className="label flex justify-between text-[10px]"><span>Season distance to date</span><span className="text-paper">{Math.round((cumulative / total) * 100)}%</span></dt>
              <dd className="mt-2">
                <div className="h-1.5 bg-white/10"><div className="h-full bg-racing transition-all duration-500" style={{ width: `${(cumulative / total) * 100}%` }} /></div>
                <div className="mt-2 font-mono text-xs tabular-nums text-silver">{fmt(cumulative)} / {fmt(total)} km</div>
              </dd>
            </div>
          </dl>
          <dl className="grid flex-1 grid-cols-2 text-center">
            {[
              ["Rounds", rounds],
              ["European", europe],
              ["Longest leg", `${fmt(max)} km`],
              ["By road", `${Math.round((roadKm / total) * 100)}% of km`],
            ].map(([k, v], i) => (
              <div key={k as string} className={cx("p-4", i % 2 === 0 && "border-r border-white/10", i < 2 && "border-b border-white/10")}>
                <dt className="label text-[9px]">{k}</dt>
                <dd className="mt-1 font-mono text-sm text-paper">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Leg telemetry chart */}
      <div className="border-t border-white/10 p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="label text-[10px]">Leg distance telemetry · km per leg (click a bar)</span>
          <span className="font-mono text-[10px] text-silver">Longest: {longest.fromName} → {longest.toName}</span>
        </div>
        <div className="flex h-28 items-end gap-[3px]" role="listbox" aria-label="Season legs">
          {legs.map((l, i) => (
            <button
              key={i}
              role="option"
              aria-selected={i === sel}
              title={`${l.fromName} → ${l.toName}: ${fmt(l.km)} km`}
              onClick={() => setSel(i)}
              className="group relative flex h-full flex-1 flex-col justify-end"
            >
              <span
                className={cx("block w-full transition-colors", i === sel ? "bg-racing" : l.mode === "road" ? "bg-paper/50 group-hover:bg-paper" : "bg-silver-600 group-hover:bg-silver-300")}
                style={{ height: `${Math.max(3, (l.km / max) * 100)}%` }}
              />
            </button>
          ))}
        </div>
        <div className="mt-2 flex justify-between font-mono text-[9px] uppercase text-silver-600">
          <span>Base → R01</span>
          <span>R{String(rounds).padStart(2, "0")} → Base</span>
        </div>
        <p className="mt-3 text-[11px] leading-relaxed text-silver-600">
          Distances are computed great-circle (as-the-crow-flies) from circuit coordinates for a representative 24-round calendar; mode is a rule of thumb (Europe ↔ Europe by road, otherwise air). Edit the calendar in <code className="text-silver">content/logistics.ts</code>.
        </p>
      </div>
    </div>
  );
}
