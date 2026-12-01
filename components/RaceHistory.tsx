"use client";

import { useState } from "react";
import { MapPin, ChevronDown, Calendar, Trophy, Wrench, ListChecks } from "lucide-react";
import { experiences } from "@/content/experience";
import type { ExperienceType } from "@/content/types";
import { cx } from "@/lib/site";
import { DocLink, MediaFrame, PlaceholderBadge } from "./primitives";

const flag: Record<ExperienceType, string> = {
  Internship: "bg-racing",
  Professional: "bg-paper",
  Volunteering: "bg-signal-green",
  "Student Association": "bg-sky-400",
  Leadership: "bg-signal-amber",
  Exchange: "bg-signal-purple",
  Conference: "bg-racing chequer",
  Competition: "chequer bg-carbon-900",
};

export default function RaceHistory() {
  const types = Array.from(new Set(experiences.map((e) => e.type)));
  const [filter, setFilter] = useState<string>("All");
  const [open, setOpen] = useState<string | null>(experiences[0]?.id ?? null);
  const list = experiences.filter((e) => filter === "All" || e.type === filter);

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      {/* Legend / filter */}
      <aside className="min-w-0 lg:col-span-3">
        <div className="lg:sticky lg:top-24">
          <div className="label mb-3">Season legend</div>
          <ul className="no-scrollbar -mx-4 flex gap-1 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:px-0">
            {["All", ...types].map((t) => {
              const count = t === "All" ? experiences.length : experiences.filter((e) => e.type === t).length;
              return (
                <li key={t} className="shrink-0">
                  <button
                    onClick={() => setFilter(t)}
                    aria-pressed={filter === t}
                    className={cx(
                      "flex w-full items-center justify-between gap-4 border px-3 py-2.5 text-left font-mono text-[11px] uppercase tracking-wider transition",
                      filter === t ? "border-ink/40 bg-ink/5 text-paper" : "border-ink/10 text-silver hover:text-paper",
                    )}
                  >
                    <span className="flex items-center gap-2 whitespace-nowrap">
                      <span className={cx("h-3 w-4", t === "All" ? "kerb" : flag[t as ExperienceType])} />
                      {t}
                    </span>
                    <span className="tabular-nums text-silver-600">{String(count).padStart(2, "0")}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </aside>

      {/* Calendar */}
      <ol className="relative min-w-0 lg:col-span-9">
        <span className="absolute bottom-0 left-[27px] top-0 w-px bg-ink/10 sm:left-[39px]" aria-hidden />
        {list.map((e, i) => {
          const isOpen = open === e.id;
          const round = experiences.length - experiences.indexOf(e);
          return (
            <li key={e.id} className="relative pb-5 pl-16 sm:pl-24">
              <div className="absolute left-0 top-0 flex w-14 flex-col items-center sm:w-20">
                <span className="bg-carbon-900 py-1 font-mono text-[10px] uppercase tracking-wider text-silver">Rnd</span>
                <span className="bg-carbon-900 font-display text-2xl font-bold leading-none sm:text-3xl">{String(round).padStart(2, "0")}</span>
              </div>
              <article className={cx("border transition", isOpen ? "border-ink/25 bg-carbon-850" : "border-ink/10 bg-carbon-900 hover:border-ink/20")}>
                <button
                  onClick={() => setOpen(isOpen ? null : e.id)}
                  aria-expanded={isOpen}
                  aria-controls={`exp-${e.id}`}
                  className="flex w-full items-start gap-4 p-5 text-left"
                >
                  <span className={cx("mt-1 h-4 w-6 shrink-0", flag[e.type])} aria-hidden />
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-silver">
                      {e.type}
                      {e.placeholder && <PlaceholderBadge />}
                    </span>
                    <span className="mt-1 block font-display text-xl font-bold uppercase leading-tight sm:text-2xl">{e.role}</span>
                    <span className="mt-1 block text-sm text-paper/90">{e.organization}</span>
                    <span className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-silver">
                      <span className="flex items-center gap-1.5"><Calendar size={12} /> {e.start} — {e.end}</span>
                      <span className="flex items-center gap-1.5"><MapPin size={12} /> {e.location}</span>
                    </span>
                  </span>
                  <ChevronDown size={18} className={cx("mt-1 shrink-0 text-silver transition-transform", isOpen && "rotate-180 text-racing")} />
                </button>
                <div id={`exp-${e.id}`} hidden={!isOpen} className="border-t border-ink/10 p-5">
                  <div className={cx("grid gap-6", e.achievements.length ? "md:grid-cols-3" : "md:grid-cols-2")}>
                    <div>
                      <h4 className="label mb-3 flex items-center gap-2 text-paper"><ListChecks size={13} className="text-racing" /> Responsibilities</h4>
                      <ul className="space-y-2 text-sm text-silver-300">
                        {e.responsibilities.map((r) => <li key={r} className="flex gap-2"><span className="text-racing">—</span>{r}</li>)}
                      </ul>
                    </div>
                    <div>
                      <h4 className="label mb-3 flex items-center gap-2 text-paper"><Wrench size={13} className="text-racing" /> Skills developed</h4>
                      <ul className="flex flex-wrap gap-1.5">
                        {e.skills.map((s, k) => <li key={k} className="chip">{s}</li>)}
                      </ul>
                    </div>
                    {e.achievements.length > 0 && <div>
                      <h4 className="label mb-3 flex items-center gap-2 text-paper"><Trophy size={13} className="text-racing" /> Achievements</h4>
                      <ul className="space-y-2 text-sm text-silver-300">
                        {e.achievements.map((r) => <li key={r} className="flex gap-2"><span className="text-racing">—</span>{r}</li>)}
                      </ul>
                    </div>}
                  </div>
                  {(e.media?.length || e.documents?.length) ? (
                    <div className="mt-6 grid items-start gap-3 sm:grid-cols-2">
                      {e.media?.map((m, k) => <MediaFrame key={k} media={m} className="aspect-video" />)}
                      {e.documents?.map((d) => <DocLink key={d.href + d.label} {...d} />)}
                    </div>
                  ) : null}
                </div>
              </article>
            </li>
          );
        })}
        <li className="relative pl-16 sm:pl-24">
          <span className="absolute left-[20px] top-1 h-4 w-4 border-2 border-dashed border-silver-600 bg-carbon-900 sm:left-[32px]" aria-hidden />
          <p className="font-mono text-[11px] uppercase tracking-wider text-silver-600">Next round — to be announced</p>
        </li>
      </ol>
    </div>
  );
}
