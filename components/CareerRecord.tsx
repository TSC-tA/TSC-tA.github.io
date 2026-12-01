"use client";

import { useEffect, useState } from "react";
import { GraduationCap, Award, FileDown, ExternalLink, X, ImageIcon, MapPin } from "lucide-react";
import { records } from "@/content/records";
import type { RecordEntry, RecordKind } from "@/content/types";
import { cx } from "@/lib/site";
import { MediaFrame, PlaceholderBadge } from "./primitives";

const allKinds: RecordKind[] = ["Conference", "Publication", "Certification", "Course", "Workshop", "Award", "Competition"];
const kinds = allKinds.filter((k) => records.some((r) => r.kind === k));

export default function CareerRecord() {
  const degrees = records.filter((r) => r.kind === "Degree");
  const rest = records.filter((r) => r.kind !== "Degree");
  const [tab, setTab] = useState<string>("All");
  const [lightbox, setLightbox] = useState<RecordEntry | null>(null);
  const rows = rest.filter((r) => tab === "All" || r.kind === tab);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setLightbox(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  return (
    <div>
      {/* Degrees */}
      <div className={`grid gap-5 ${degrees.length > 1 ? "md:grid-cols-2" : ""}`}>
        {degrees.map((d, i) => (
          <article key={d.id} className="relative border border-ink/10 bg-carbon-850 p-6 shadow-[0_8px_24px_-14px_rgba(43,33,28,.25)]">
            <div className="mb-4 flex items-center justify-between">
              <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-telemetry text-silver">
                <GraduationCap size={14} className="text-racing" /> Degree · P{i + 1}
              </span>
              {d.placeholder && <PlaceholderBadge />}
            </div>
            <h3 className="font-display text-2xl font-bold uppercase leading-tight">{d.title}</h3>
            <p className="mt-1 text-sm font-medium">{d.issuer}</p>
            <div className="mt-2 flex flex-wrap gap-x-4 font-mono text-[11px] text-silver">
              <span>{d.date}</span>
              {d.location && <span className="flex items-center gap-1"><MapPin size={11} />{d.location}</span>}
            </div>
            {d.details && (
              <ul className="mt-4 space-y-1.5 border-t border-ink/10 pt-4 text-sm text-silver">
                {d.details.map((x) => <li key={x} className="flex gap-2"><span className="text-racing">—</span>{x}</li>)}
              </ul>
            )}
            {d.pdf && (
              <a href={d.pdf.href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-racing hover:underline">
                <FileDown size={13} /> {d.pdf.label}
              </a>
            )}
          </article>
        ))}
      </div>

      {/* Record table */}
      <div className="mt-10 border border-ink/10 bg-carbon-850">
        <div className="flex flex-col gap-3 border-b border-ink/10 p-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-telemetry">
            <Award size={14} className="text-racing" /> Career statistics
          </span>
          <div className="no-scrollbar -mx-4 flex gap-1 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            {["All", ...kinds].map((k) => (
              <button
                key={k}
                onClick={() => setTab(k)}
                aria-pressed={tab === k}
                className={cx(
                  "shrink-0 border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider transition",
                  tab === k ? "border-paper bg-paper text-carbon-850" : "border-ink/20 text-silver hover:border-paper",
                )}
              >
                {k}
              </button>
            ))}
          </div>
        </div>
        <div className="hidden grid-cols-[90px_120px_1fr_1fr_150px] gap-4 border-b border-ink/10 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-silver md:grid">
          <span>Date</span><span>Type</span><span>Title</span><span>Issuer</span><span className="text-right">Evidence</span>
        </div>
        <ul>
          {rows.map((r) => (
            <li key={r.id} className="grid gap-1 border-b border-ink/10 px-4 py-4 last:border-0 md:grid-cols-[90px_120px_1fr_1fr_150px] md:items-center md:gap-4">
              <span className="font-mono text-[11px] text-silver">{r.date}</span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-racing">{r.kind}</span>
              <span className="font-display text-lg font-semibold uppercase leading-tight">
                {r.title} {r.placeholder && <span className="ml-1 align-middle"><PlaceholderBadge /></span>}
                {r.details && <span className="mt-0.5 block font-sans text-xs font-normal normal-case text-silver">{r.details.join(" · ")}</span>}
              </span>
              <span className="text-sm text-silver">{r.issuer}</span>
              <span className="flex flex-wrap gap-3 md:justify-end">
                {r.image && (
                  <button onClick={() => setLightbox(r)} className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider hover:text-racing" aria-label={`View certificate: ${r.title}`}>
                    <ImageIcon size={12} /> View
                  </button>
                )}
                {r.pdf && (
                  <a href={r.pdf.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider hover:text-racing">
                    <FileDown size={12} /> PDF
                  </a>
                )}
                {r.credentialUrl && (
                  <a href={r.credentialUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider hover:text-racing">
                    <ExternalLink size={12} /> Verify
                  </a>
                )}
                {!r.image && !r.pdf && !r.credentialUrl && <span className="font-mono text-[10px] text-silver-600">—</span>}
              </span>
            </li>
          ))}
          {!rows.length && <li className="px-4 py-8 text-center font-mono text-xs text-silver">No entries yet.</li>}
        </ul>
      </div>

      {lightbox && (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-carbon-950/90 p-4 backdrop-blur" role="dialog" aria-modal="true" aria-label={lightbox.title} onClick={() => setLightbox(null)}>
          <div className="relative w-full max-w-3xl border border-ink/15 bg-carbon-900 p-3" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between px-1">
              <span className="font-mono text-[11px] uppercase tracking-wider text-silver">{lightbox.kind} · {lightbox.title}</span>
              <button onClick={() => setLightbox(null)} className="p-1 text-silver hover:text-paper" aria-label="Close" autoFocus>
                <X size={18} />
              </button>
            </div>
            <MediaFrame media={lightbox.image} className="aspect-[1.414/1]" sizes="(min-width:768px) 768px, 100vw" />
          </div>
        </div>
      )}
    </div>
  );
}
