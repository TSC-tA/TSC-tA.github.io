import { profile, fullName } from "@/content/profile";
import { sections } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-carbon-950">
      <div className="kerb h-1" aria-hidden />
      <div className="container-x grid gap-8 py-12 md:grid-cols-3">
        <div>
          <div className="font-display text-2xl font-bold uppercase">{fullName}</div>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-silver">{profile.headline}</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-2">
          {sections.map((s) => (
            <a key={s.id} href={`/#${s.id}`} className="font-mono text-[11px] uppercase tracking-wider text-silver hover:text-paper">
              <span className="text-racing">{s.code}</span> {s.short}
            </a>
          ))}
        </nav>
        <div className="flex flex-col gap-2 md:items-end">
          <a href={`mailto:${profile.email}`} className="text-sm hover:text-racing">{profile.email}</a>
          <a href={profile.cvUrl} download className="font-mono text-[11px] uppercase tracking-wider text-silver hover:text-paper">Download CV ↓</a>
          <a href="#grid" className="font-mono text-[11px] uppercase tracking-wider text-silver hover:text-paper">Back to grid ↑</a>
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="container-x flex flex-col justify-between gap-2 py-5 font-mono text-[10px] uppercase tracking-wider text-silver-600 sm:flex-row">
          <span>© {new Date().getFullYear()} {fullName}</span>
          <span>Personal portfolio · Not affiliated with Formula 1 or any team</span>
        </div>
      </div>
    </footer>
  );
}
