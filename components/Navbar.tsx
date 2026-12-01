"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Download } from "lucide-react";
import { sections, cx } from "@/lib/site";
import { profile } from "@/content/profile";

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [active, setActive] = useState<string>("grid");
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? h.scrollTop / max : 0);
      setScrolled(h.scrollTop > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const idx = Math.max(0, sections.findIndex((s) => s.id === active));

  return (
    <header
      className={cx(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || !isHome ? "border-b border-ink/10 bg-carbon-950/85 backdrop-blur-md" : "bg-transparent",
      )}
    >
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <a href="/#grid" className="group flex items-center gap-3" aria-label="Back to top">
          <span className="grid h-8 w-11 place-items-center bg-racing font-display text-base font-bold italic tracking-wide text-white [clip-path:polygon(12%_0,100%_0,88%_100%,0_100%)]">
            {profile.number}
          </span>
          <span className="font-display text-lg font-bold uppercase tracking-[0.14em]">{profile.code}</span>
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center">
            {sections.slice(1).map((s) => (
              <li key={s.id}>
                <a
                  href={`/#${s.id}`}
                  className={cx(
                    "relative block px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors",
                    isHome && active === s.id ? "text-paper" : "text-silver hover:text-paper",
                  )}
                >
                  <span className="mr-1 text-racing">{s.code}</span>
                  {s.short}
                  {isHome && active === s.id && <span className="absolute inset-x-3 -bottom-[13px] h-[2px] bg-racing" />}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-silver md:flex xl:hidden 2xl:flex" title="Current semester" aria-hidden>
            <span className="text-racing">SEM</span>
            <span className="tabular-nums text-paper">{String(profile.degree.currentSemester).padStart(2, "0")}/{String(profile.degree.totalSemesters).padStart(2, "0")}</span>
          </div>
          <a href={profile.cvUrl} download className="hidden border border-ink/20 px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-paper transition hover:border-racing hover:text-racing sm:inline-flex sm:items-center sm:gap-2">
            <Download size={14} /> CV
          </a>
          <button
            className="grid h-10 w-10 place-items-center border border-ink/20 lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* sector progress bar */}
      <div className="absolute inset-x-0 bottom-0 h-[2px] bg-transparent" aria-hidden>
        <div className="h-full origin-left bg-racing transition-transform duration-150" style={{ transform: `scaleX(${progress})` }} />
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-0 top-16 z-40 overflow-y-auto bg-carbon-950/98 backdrop-blur lg:hidden">
          <nav aria-label="Mobile" className="container-x py-6">
            <ul className="divide-y divide-ink/10 border-y border-ink/10">
              {sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`/#${s.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between py-4"
                  >
                    <span className="font-display text-2xl font-semibold uppercase tracking-wide">{s.label}</span>
                    <span className="font-mono text-xs text-racing">{s.code}</span>
                  </a>
                </li>
              ))}
            </ul>
            <a href={profile.cvUrl} download className="btn-primary mt-6 w-full">
              <Download size={16} /> Download CV
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
