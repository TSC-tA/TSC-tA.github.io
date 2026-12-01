"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ArrowUpRight, X, FileText, Wrench } from "lucide-react";
import { projects, projectCategories } from "@/content/projects";
import type { Project } from "@/content/types";
import { cx } from "@/lib/site";
import { MediaFrame, PlaceholderBadge } from "./primitives";

const codeFor = (p: Project) => `PRJ-${String(projects.findIndex((x) => x.slug === p.slug) + 1).padStart(3, "0")}`;

export function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="group relative flex flex-col border border-ink/10 bg-carbon-850 transition duration-300 hover:-translate-y-1 hover:border-ink/30">
      <header className="flex items-center justify-between border-b border-ink/10 px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-silver">
        <span>
          <span className="text-racing">{codeFor(p)}</span> · Rev A
        </span>
        <span className="flex items-center gap-2">
          {p.placeholder && <PlaceholderBadge />}
          {p.featured && <span className="text-paper">★ Featured</span>}
        </span>
      </header>
      <MediaFrame media={p.cover} className="aspect-[16/9]" sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" />
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-racing">{p.category}</div>
        <h3 className="font-display text-2xl font-bold uppercase leading-tight">
          <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0">
            {p.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-silver-300">{p.summary}</p>
        {p.metrics?.length ? (
          <dl className="mt-4 grid grid-cols-2 gap-px border border-ink/10 bg-ink/10">
            {p.metrics.slice(0, 2).map((m) => (
              <div key={m.label} className="bg-carbon-900 px-3 py-2">
                <dt className="font-mono text-[9px] uppercase tracking-wider text-silver">{m.label}</dt>
                <dd className="font-display text-lg font-bold leading-tight text-paper">{m.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.tools.slice(0, 3).map((t) => (
            <span key={t} className="border border-ink/10 px-2 py-0.5 font-mono text-[10px] text-silver">
              {t}
            </span>
          ))}
        </div>
        <dl className="mt-auto grid grid-cols-3 gap-2 border-t border-ink/10 pt-4 font-mono text-[10px] uppercase tracking-wider ">
          <div>
            <dt className="text-silver-600">Date</dt>
            <dd className="mt-0.5 whitespace-nowrap text-silver-300">{p.date}</dd>
          </div>
          {p.duration ? (
            <div>
              <dt className="text-silver-600">Duration</dt>
              <dd className="mt-0.5 truncate text-silver-300">{p.duration}</dd>
            </div>
          ) : (
            <div aria-hidden />
          )}
          <div className="text-right">
            <dt className="text-silver-600">Files</dt>
            <dd className="mt-0.5 flex items-center justify-end gap-1 text-silver-300">
              <FileText size={11} /> {(p.documents?.length ?? 0) + (p.links?.length ?? 0)}
            </dd>
          </div>
        </dl>
      </div>
      <ArrowUpRight className="absolute right-4 top-12 text-racing opacity-0 transition group-hover:opacity-100" size={20} aria-hidden />
      <span className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-racing transition-transform duration-300 group-hover:scale-x-100" aria-hidden />
    </article>
  );
}

export default function Garage({ initialCategory = "All" }: { initialCategory?: string }) {
  const [cat, setCat] = useState<string>(initialCategory);
  const [q, setQ] = useState("");

  const counts = useMemo(() => {
    const m: Record<string, number> = { All: projects.length };
    projects.forEach((p) => (m[p.category] = (m[p.category] ?? 0) + 1));
    return m;
  }, []);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return projects.filter((p) => {
      if (cat !== "All" && p.category !== cat) return false;
      if (!term) return true;
      return [p.title, p.summary, p.category, p.problem, p.contribution, ...p.tools, ...p.results].join(" ").toLowerCase().includes(term);
    });
  }, [cat, q]);

  const filters = ["All", ...projectCategories.filter((c) => counts[c])];

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 border-y border-ink/10 py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="no-scrollbar -mx-4 flex gap-1 overflow-x-auto px-4 lg:mx-0 lg:flex-wrap lg:px-0" role="tablist" aria-label="Project categories">
          {filters.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={cat === f}
              onClick={() => setCat(f)}
              className={cx(
                "shrink-0 whitespace-nowrap border px-3 py-2 font-mono text-[11px] uppercase tracking-wider transition",
                cat === f ? "border-racing bg-racing text-white" : "border-ink/10 text-silver hover:border-ink/30 hover:text-paper",
              )}
            >
              {f} <span className={cx("ml-1", cat === f ? "text-white/70" : "text-silver-600")}>{counts[f] ?? 0}</span>
            </button>
          ))}
        </div>
        <label className="relative block lg:w-72">
          <span className="sr-only">Search projects</span>
          <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-silver" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search projects, tools…"
            className="w-full border border-ink/15 bg-carbon-950 py-2.5 pl-9 pr-9 font-mono text-xs text-paper placeholder:text-silver-600 focus:border-racing focus:outline-none"
          />
          {q && (
            <button onClick={() => setQ("")} className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-silver hover:text-paper" aria-label="Clear search">
              <X size={14} />
            </button>
          )}
        </label>
      </div>

      <p className="mb-4 font-mono text-[11px] uppercase tracking-wider text-silver" aria-live="polite">
        Showing <span className="text-paper">{filtered.length}</span> of {projects.length} files
      </p>

      {filtered.length ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <ProjectCard key={p.slug} p={p} />
          ))}
        </div>
      ) : (
        <div className="grid place-items-center border border-dashed border-ink/15 py-20 text-center">
          <Wrench className="mb-3 text-silver" />
          <p className="font-display text-xl uppercase">No files in this bay</p>
          <p className="mt-1 text-sm text-silver">Try another category or search term.</p>
          <button onClick={() => { setQ(""); setCat("All"); }} className="btn-ghost mt-5">Reset filters</button>
        </div>
      )}
    </div>
  );
}
