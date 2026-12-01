"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Download } from "lucide-react";
import { pages, cx } from "@/lib/site";
import { profile } from "@/content/profile";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className={cx("fixed inset-x-0 top-0 z-50 transition-colors duration-300", scrolled || pathname !== "/" ? "border-b border-ink/10 bg-carbon-900/90 backdrop-blur-md" : "bg-transparent")}>
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3" aria-label="Home">
          <span className="grid h-8 w-11 place-items-center bg-racing font-display text-base font-bold italic tracking-wide text-white [clip-path:polygon(12%_0,100%_0,88%_100%,0_100%)]">
            {profile.number}
          </span>
          <span className="font-badge text-base uppercase tracking-[0.12em]">{profile.code}</span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center">
            {pages.map((p) => (
              <li key={p.href}>
                <Link
                  href={p.href}
                  aria-current={isActive(p.href) ? "page" : undefined}
                  className={cx("relative block px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors", isActive(p.href) ? "text-paper" : "text-silver hover:text-paper")}
                >
                  {p.label}
                  {isActive(p.href) && <span className="absolute inset-x-3 -bottom-[13px] h-[2px] bg-racing" />}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a href={profile.cvUrl} download className="hidden items-center gap-2 border border-ink/20 px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-paper transition hover:border-racing hover:text-racing sm:inline-flex">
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

      {open && (
        <div id="mobile-menu" className="fixed inset-0 top-16 z-40 overflow-y-auto bg-carbon-900 lg:hidden">
          <nav aria-label="Mobile" className="container-x py-6">
            <ul className="divide-y divide-ink/10 border-y border-ink/10">
              {[{ href: "/", code: "00", label: "Home" }, ...pages].map((p) => (
                <li key={p.href}>
                  <Link href={p.href} onClick={() => setOpen(false)} className="flex items-baseline justify-between py-4">
                    <span className="font-display text-2xl font-semibold uppercase tracking-wide">{p.label}</span>
                    <span className="font-mono text-xs text-racing">{p.code}</span>
                  </Link>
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
