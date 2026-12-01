import Image from "next/image";
import { ImageIcon, FileText } from "lucide-react";
import type { Media } from "@/content/types";
import { cx } from "@/lib/site";
import { Reveal } from "./ui";

export function SectionHeader({
  code,
  eyebrow,
  title,
  intro,
  light = false,
}: {
  code: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  light?: boolean;
}) {
  return (
    <Reveal className="mb-12 grid gap-6 md:mb-16 md:grid-cols-12 md:items-end">
      <div className="md:col-span-7">
        <div className={cx("mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-telemetry", light ? "text-carbon-700" : "text-silver")}>
          <span className="bg-racing px-1.5 py-0.5 text-white">{code}</span>
          <span className={cx("h-px w-10", light ? "bg-carbon-900/30" : "bg-white/25")} />
          {eyebrow}
        </div>
        <h2 className={cx("font-display text-4xl font-bold uppercase leading-[0.92] tracking-tight sm:text-5xl lg:text-6xl", light ? "text-carbon-900" : "text-paper")}>
          {title}
        </h2>
      </div>
      {intro && (
        <p className={cx("max-w-xl text-base leading-relaxed md:col-span-5 md:justify-self-end", light ? "text-carbon-700" : "text-silver-300")}>
          {intro}
        </p>
      )}
    </Reveal>
  );
}

export function PlaceholderBadge({ light = false }: { light?: boolean }) {
  return (
    <span
      title="Template entry — replace in /content"
      className={cx(
        "inline-flex items-center gap-1 border border-dashed px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider",
        light ? "border-carbon-700/40 text-carbon-700" : "border-signal-amber/50 text-signal-amber",
      )}
    >
      Template
    </span>
  );
}

/** Shows an optimised image, or a blueprint-style placeholder frame when no src is set. */
export function MediaFrame({ media, className, priority, sizes = "(min-width: 1024px) 50vw, 100vw", light = false }: { media?: Media; className?: string; priority?: boolean; sizes?: string; light?: boolean }) {
  if (media?.src) {
    return (
      <figure className={cx("relative overflow-hidden", media.fit === "contain" && "bg-white", className)}>
        <Image src={media.src} alt={media.alt} fill sizes={sizes} priority={priority} className={media.fit === "contain" ? "bg-white object-contain p-2" : "object-cover"} />
      </figure>
    );
  }
  return (
    <figure
      className={cx(
        "relative grid place-items-center overflow-hidden border",
        light ? "paper-grid border-carbon-900/15 text-carbon-700" : "grid-bg-fine border-white/10 bg-navy-900/60 text-silver",
        className,
      )}
      aria-label={media?.alt ?? "Image placeholder"}
    >
      <svg className="absolute inset-0 h-full w-full opacity-40" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden>
        <line x1="0" y1="0" x2="100" y2="100" stroke="currentColor" strokeWidth="0.2" vectorEffect="non-scaling-stroke" />
        <line x1="100" y1="0" x2="0" y2="100" stroke="currentColor" strokeWidth="0.2" vectorEffect="non-scaling-stroke" />
      </svg>
      <figcaption className="relative flex flex-col items-center gap-2 bg-inherit px-3 py-2 text-center">
        <ImageIcon size={20} strokeWidth={1.4} />
        <span className="font-mono text-[10px] uppercase tracking-wider">{media?.caption ?? "Image placeholder"}</span>
      </figcaption>
    </figure>
  );
}

export function DocLink({ label, href, meta }: { label: string; href: string; meta?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center justify-between gap-4 border border-white/10 px-4 py-3 transition hover:border-racing"
    >
      <span className="flex items-center gap-3">
        <FileText size={16} className="text-racing" />
        <span className="text-sm">{label}</span>
      </span>
      {meta && <span className="font-mono text-[10px] uppercase tracking-wider text-silver">{meta}</span>}
    </a>
  );
}
