import { geoNaturalEarth1, geoPath, geoGraticule10, geoDistance } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import landTopo from "world-atlas/land-110m.json";
import { season, teamBase, pillars, raceWeek, personalNote } from "@/content/logistics";
import GridOps, { type Leg, type MapPoint } from "./GridOps";
import { SectionHeader } from "./primitives";
import { Reveal } from "./ui";
import { Factory, Warehouse, Plane, Ship, Truck, Flag, RotateCcw } from "lucide-react";

const W = 960;
const H = 480;
const R_EARTH = 6371;

function buildMap() {
  const topo = landTopo as unknown as Topology<{ land: GeometryCollection }>;
  const land = feature(topo, topo.objects.land);
  const projection = geoNaturalEarth1().fitExtent([[8, 8], [W - 8, H - 8]], { type: "Sphere" });
  const path = geoPath(projection).digits(1);

  const stops = [
    { id: "base", name: "Factory", country: teamBase.city, lat: teamBase.lat, lon: teamBase.lon, region: "Europe" as const },
    ...season,
  ];
  const points: MapPoint[] = stops.map((s, i) => {
    const [x, y] = projection([s.lon, s.lat]) ?? [0, 0];
    return { id: s.id, name: s.name, country: s.country, region: s.region, x, y, round: i };
  });

  const legs: Leg[] = [];
  for (let i = 0; i < stops.length; i++) {
    const a = stops[i];
    const b = stops[(i + 1) % stops.length];
    const km = Math.round(geoDistance([a.lon, a.lat], [b.lon, b.lat]) * R_EARTH);
    const mode = a.region === "Europe" && b.region === "Europe" ? "road" : "air";
    legs.push({
      from: a.id,
      to: b.id,
      fromName: a.name,
      toName: b.name,
      km,
      mode,
      d: path({ type: "LineString", coordinates: [[a.lon, a.lat], [b.lon, b.lat]] }) ?? "",
    });
  }

  return {
    land: path(land) ?? "",
    graticule: path(geoGraticule10()) ?? "",
    sphere: path({ type: "Sphere" }) ?? "",
    points,
    legs,
  };
}

const flow = [
  { icon: Factory, title: "Factory", text: "Build, test, kit & crate" },
  { icon: Warehouse, title: "Consolidation", text: "Pack lists, carnets, manifests" },
  { icon: Plane, title: "Air", text: "Cars, spares, IT — time-critical", tone: "red" },
  { icon: Ship, title: "Sea", text: "Duplicate kits — bulky, non-critical" },
  { icon: Truck, title: "Road", text: "European rounds — convoys" },
  { icon: Flag, title: "Circuit", text: "Garage build → race → teardown" },
  { icon: RotateCcw, title: "Return", text: "Next round, or back to base" },
];

export default function BehindTheGrid() {
  const map = buildMap();
  return (
    <section id="behind-the-grid" className="relative overflow-hidden border-t border-white/10 bg-navy-950 py-24 md:py-32">
      <div className="grid-bg absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_60%)]" aria-hidden />
      <div className="container-x relative">
        <SectionHeader
          code="06"
          eyebrow="Special feature"
          title={<>Behind the grid<span className="text-racing">:</span><br /><span className="text-silver-300">The logistics of performance</span></>}
          intro="A race weekend is a supply chain under a stopwatch. This is where my two interests meet — engineering performance on track, and operational excellence behind it."
        />

        <Reveal className="mb-14 border-l-2 border-racing pl-6">
          <p className="max-w-3xl font-display text-xl font-medium uppercase leading-snug tracking-wide text-paper/90 sm:text-2xl">“{personalNote}”</p>
        </Reveal>

        <GridOps {...map} width={W} height={H} />

        {/* Supply chain flow */}
        <div className="mt-24">
          <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="label mb-2">Fig. 06.2</div>
              <h3 className="font-display text-3xl font-bold uppercase">The race-to-race supply chain</h3>
            </div>
            <p className="max-w-md text-sm text-silver-300">Freight is segmented by urgency, not by convenience. The same principles drive any time-sensitive supply chain.</p>
          </Reveal>
          <ol className="grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-7">
            {flow.map(({ icon: Icon, title, text, tone }, i) => (
              <Reveal as="li" key={title} delay={i * 60} className="group relative bg-navy-950 p-5 transition hover:bg-navy-900">
                <div className="mb-6 flex items-center justify-between">
                  <span className="font-mono text-[10px] text-silver">{String(i + 1).padStart(2, "0")}</span>
                  <Icon size={20} strokeWidth={1.5} className={tone === "red" ? "text-racing" : "text-paper"} />
                </div>
                <div className="font-display text-lg font-bold uppercase">{title}</div>
                <p className="mt-1 text-xs leading-relaxed text-silver">{text}</p>
                {i < flow.length - 1 && (
                  <svg className="absolute -right-3 top-1/2 z-10 hidden h-3 w-6 -translate-y-1/2 lg:block" viewBox="0 0 24 12" aria-hidden>
                    <path d="M0 6 H20 M15 1 L21 6 L15 11" stroke="#e10600" strokeWidth="1.5" fill="none" />
                  </svg>
                )}
              </Reveal>
            ))}
          </ol>
        </div>

        {/* Pillars */}
        <div className="mt-24">
          <Reveal className="mb-8">
            <div className="label mb-2">Fig. 06.3</div>
            <h3 className="font-display text-3xl font-bold uppercase">Eight lenses: on the grid ⇄ in the supply chain</h3>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {pillars.map((p, i) => (
              <Reveal key={p.id} delay={(i % 4) * 60} as="article" className="flex flex-col border border-white/10 bg-navy-900/60">
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
                  <h4 className="font-display text-lg font-bold uppercase leading-tight">{p.title}</h4>
                  <span className="font-mono text-[10px] text-racing">{p.code}</span>
                </div>
                <div className="flex-1 space-y-4 p-5 text-sm leading-relaxed">
                  <div>
                    <div className="mb-1 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-racing">
                      <span className="h-1.5 w-1.5 bg-racing" /> On the grid
                    </div>
                    <p className="text-silver-300">{p.f1}</p>
                  </div>
                  <div className="border-t border-dashed border-white/10 pt-4">
                    <div className="mb-1 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-paper">
                      <span className="h-1.5 w-1.5 bg-paper" /> In the supply chain
                    </div>
                    <p className="text-paper/85">{p.scm}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Race week */}
        <div className="mt-24">
          <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="label mb-2">Fig. 06.4</div>
              <h3 className="font-display text-3xl font-bold uppercase">Anatomy of a flyaway race week</h3>
            </div>
            <span className="label">Illustrative sequence</span>
          </Reveal>
          <ol className="no-scrollbar -mx-4 flex snap-x gap-0 overflow-x-auto px-4 pb-2 lg:mx-0 lg:grid lg:grid-cols-9 lg:px-0">
            {raceWeek.map((s, i) => (
              <li key={i} className="relative w-56 shrink-0 snap-start border-t-2 border-white/15 pr-4 pt-5 lg:w-auto">
                <span className={`absolute -top-[7px] left-0 h-3 w-3 ${i === 7 ? "chequer border border-paper bg-carbon-900" : i === raceWeek.length - 1 ? "bg-paper" : "bg-racing"}`} aria-hidden />
                <div className="font-mono text-[11px] uppercase tracking-wider text-racing">{s.t}</div>
                <div className="mt-1 font-display text-base font-bold uppercase leading-tight">{s.label}</div>
                <p className="mt-1.5 text-xs leading-relaxed text-silver">{s.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
