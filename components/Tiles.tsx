import Link from "next/link";
import {
  ArrowRight,
  FlaskConical,
  Cog,
  Box,
  Truck,
  BarChart3,
  GraduationCap,
  Lightbulb,
  User,
  Flag,
  Gauge,
  Award,
  Radio,
  type LucideIcon,
} from "lucide-react";
import type { ProjectCategory } from "@/content/types";
import { projects, categoryInfo, activeCategories } from "@/content/projects";
import { experiences } from "@/content/experience";
import { skillGroups } from "@/content/skills";
import { records } from "@/content/records";

const categoryIcon: Record<ProjectCategory, LucideIcon> = {
  Research: FlaskConical,
  Engineering: Cog,
  "CAD & 3D Design": Box,
  "Logistics & Supply Chain": Truck,
  "Data Analysis": BarChart3,
  Academic: GraduationCap,
  Personal: Lightbulb,
};

type TileData = { href: string; code: string; title: string; description: string; meta: string; icon: LucideIcon; accent?: boolean };

function Tile({ t }: { t: TileData }) {
  const Icon = t.icon;
  return (
    <Link
      href={t.href}
      className="group relative flex min-h-[210px] flex-col justify-between overflow-hidden border border-ink/10 bg-carbon-850 p-6 shadow-[0_8px_24px_-16px_rgba(43,33,28,.3)] transition duration-300 hover:-translate-y-1 hover:border-racing/60 hover:shadow-[0_16px_32px_-16px_rgba(212,33,15,.35)]"
    >
      <div className="flex items-start justify-between">
        <span className={`grid h-12 w-12 place-items-center ${t.accent ? "bg-racing text-white" : "bg-carbon-800 text-paper"} transition group-hover:bg-racing group-hover:text-white`}>
          <Icon size={22} strokeWidth={1.6} />
        </span>
        <span className="font-mono text-[11px] text-silver">{t.code}</span>
      </div>
      <div>
        <h3 className="mt-6 font-badge text-lg uppercase leading-snug sm:text-xl">{t.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-silver-300">{t.description}</p>
      </div>
      <div className="mt-5 flex items-center justify-between border-t border-ink/10 pt-4">
        <span className="font-mono text-[11px] uppercase tracking-wider text-silver">{t.meta}</span>
        <span className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-racing">
          Open <ArrowRight size={16} className="transition group-hover:translate-x-1" />
        </span>
      </div>
      <span className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-racing transition-transform duration-300 group-hover:scale-x-100" aria-hidden />
    </Link>
  );
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

export function ProjectCategoryTiles({ startCode = 1 }: { startCode?: number }) {
  const tiles: TileData[] = activeCategories().map((c, i) => ({
    href: `/projects/category/${categoryInfo[c].slug}`,
    code: String(startCode + i).padStart(2, "0"),
    title: categoryInfo[c].title,
    description: categoryInfo[c].description,
    meta: plural(projects.filter((p) => p.category === c).length, "project"),
    icon: categoryIcon[c],
    accent: c === "Research",
  }));
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {tiles.map((t) => (
        <Tile key={t.href} t={t} />
      ))}
    </div>
  );
}

export function ProfileTiles({ startCode = 1 }: { startCode?: number }) {
  const data: Omit<TileData, "code">[] = [
    { href: "/about", title: "About Me", description: "Who I am, my thematic area — logistics & supply chain — and my journey.", meta: "Profile", icon: User },
    { href: "/experience", title: "Experience", description: "Conference, teaching, Erasmus+ exchange, volunteering and internship.", meta: plural(experiences.length, "entry").replace("entrys", "entries"), icon: Flag },
    { href: "/skills", title: "Skills", description: "Research, management, accounting, analysis and languages.", meta: plural(skillGroups.length, "group"), icon: Gauge },
    { href: "/education", title: "Education & Certifications", description: "Degree, conference presentation, publication and certifications.", meta: plural(records.length, "record"), icon: Award },
    { href: "/contact", title: "Contact", description: "Email, LinkedIn, GitHub — or send me a message.", meta: "Team radio", icon: Radio },
  ];
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {data.map((t, i) => (
        <Tile key={t.href} t={{ ...t, code: String(startCode + i).padStart(2, "0") }} />
      ))}
    </div>
  );
}
