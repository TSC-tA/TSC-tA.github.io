import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SectionHeader } from "./primitives";

/** Layout for every inner page: back link, title block, content. */
export default function SubPage({
  code,
  eyebrow,
  title,
  intro,
  back = { href: "/", label: "Home" },
  children,
}: {
  code: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  back?: { href: string; label: string };
  children: React.ReactNode;
}) {
  return (
    <section className="relative pb-24 pt-28 md:pt-32">
      <div className="grid-bg absolute inset-x-0 top-0 -z-10 h-[420px] [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden />
      <div className="container-x">
        <Link href={back.href} className="mb-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-silver transition hover:text-racing">
          <ArrowLeft size={14} /> {back.label}
        </Link>
        <SectionHeader code={code} eyebrow={eyebrow} title={title} intro={intro} />
        {children}
      </div>
    </section>
  );
}
