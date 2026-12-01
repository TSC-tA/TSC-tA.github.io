import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, Calendar, Clock, Wrench } from "lucide-react";
import { projects, getProject, categoryInfo } from "@/content/projects";
import { DocLink, MediaFrame, PlaceholderBadge } from "@/components/primitives";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: p.title, description: p.summary, type: "article" },
  };
}

function Block({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-ink/10 py-8">
      <h2 className="mb-4 flex items-baseline gap-3 font-display text-2xl font-bold uppercase">
        <span className="font-mono text-sm text-racing">{n}</span>
        {title}
      </h2>
      <div className="text-base leading-relaxed text-silver-300">{children}</div>
    </section>
  );
}

const List = ({ items }: { items: string[] }) => (
  <ul className="space-y-2">
    {items.map((x, i) => (
      <li key={i} className="flex gap-3">
        <span className="mt-[9px] h-1 w-3 shrink-0 bg-racing" />
        {x}
      </li>
    ))}
  </ul>
);

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const i = projects.indexOf(p);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const code = `PRJ-${String(i + 1).padStart(3, "0")}`;

  return (
    <article className="pb-24 pt-16">
      {/* Title block */}
      <header className="relative border-b border-ink/10 bg-carbon-950">
        <div className="grid-bg absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden />
        <div className="container-x relative py-12 md:py-16">
          <Link href={`/projects/category/${categoryInfo[p.category].slug}`} className="mb-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-silver hover:text-racing">
            <ArrowLeft size={14} /> {categoryInfo[p.category].title}
          </Link>
          <div className="mb-4 flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-silver">
            <span className="bg-racing px-1.5 py-0.5 text-white">{code}</span>
            <span>Technical report · Rev A</span>
            <span className="text-racing">{p.category}</span>
            {p.placeholder && <PlaceholderBadge />}
          </div>
          <h1 className="max-w-5xl font-badge text-2xl uppercase leading-[1.15] sm:text-4xl">{p.title}</h1>
          <p className="mt-5 max-w-3xl text-lg text-silver-300">{p.summary}</p>
          {p.authors && <p className="mt-4 max-w-3xl text-sm text-paper/85">{p.authors}</p>}
          {p.context && <p className="mt-1 max-w-3xl font-mono text-[11px] uppercase tracking-wider text-silver">{p.context}</p>}
          {p.metrics?.length ? (
            <dl className="mt-8 grid max-w-4xl grid-cols-2 gap-px border border-ink/10 bg-ink/10 md:grid-cols-4">
              {p.metrics.map((m) => (
                <div key={m.label} className="bg-carbon-950 px-4 py-3">
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-silver">{m.label}</dt>
                  <dd className="mt-1 font-display text-3xl font-bold tabular-nums text-paper">{m.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </header>

      <div className="container-x mt-10 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <MediaFrame media={p.cover} className="aspect-[16/9]" priority sizes="(min-width:1024px) 66vw, 100vw" />
          {(() => {
            const blocks: { title: string; body: React.ReactNode }[] = [];
            if (p.problem) blocks.push({ title: "Problem statement", body: <p>{p.problem}</p> });
            if (p.objectives?.length) blocks.push({ title: "Objectives", body: <List items={p.objectives} /> });
            if (p.methodology?.length)
              blocks.push({
                title: "Methodology",
                body: (
                  <ol className="space-y-3">
                    {p.methodology.map((m, k) => (
                      <li key={k} className="grid grid-cols-[28px_1fr] gap-2">
                        <span className="font-mono text-sm text-racing">{String(k + 1).padStart(2, "0")}</span>
                        <span>{m}</span>
                      </li>
                    ))}
                  </ol>
                ),
              });
            if (p.contribution) blocks.push({ title: "My contribution", body: <p>{p.contribution}</p> });
            blocks.push({ title: "Results & achievements", body: <List items={p.results} /> });
            if (p.limitations?.length) blocks.push({ title: "Limitations", body: <List items={p.limitations} /> });
            return blocks.map((b, k) => (
              <Block key={b.title} n={`${k + 1}.0`} title={b.title}>{b.body}</Block>
            ));
          })()}
          {p.gallery?.length ? (
            <Block n="Fig." title="Images & diagrams">
              <div className="grid gap-4 sm:grid-cols-2">
                {p.gallery.map((g, k) => (
                  <div key={k} className={p.gallery!.length % 2 && k === 0 ? "sm:col-span-2" : ""}>
                    <MediaFrame media={g} className={p.gallery!.length % 2 && k === 0 ? "aspect-[2.15/1]" : "aspect-[4/3]"} sizes="(min-width:1024px) 33vw, 100vw" />
                    {g.caption && <p className="mt-2 font-mono text-[11px] text-silver">Fig. {k + 1} — {g.caption}</p>}
                  </div>
                ))}
              </div>
            </Block>
          ) : null}
        </div>

        <aside className="lg:col-span-4">
          <div className="space-y-6 lg:sticky lg:top-24">
            <div className="panel ticks">
              <div className="border-b border-ink/10 px-5 py-3 label text-paper">Spec sheet</div>
              <dl className="divide-y divide-ink/5 text-sm">
                {[
                  [Calendar, "Date", p.date],
                  [Clock, "Duration", p.duration],
                  [Wrench, "Category", p.category],
                ].filter(([, , v]) => v).map(([Icon, k, v]) => {
                  const I = Icon as typeof Calendar;
                  return (
                    <div key={k as string} className="flex items-center justify-between gap-4 px-5 py-3">
                      <dt className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-silver"><I size={12} /> {k as string}</dt>
                      <dd className="text-right text-paper">{v as string}</dd>
                    </div>
                  );
                })}
              </dl>
              <div className="border-t border-ink/10 px-5 py-4">
                <div className="label mb-3 text-[10px]">Tools & software</div>
                <ul className="flex flex-wrap gap-1.5">
                  {p.tools.map((t) => <li key={t} className="chip">{t}</li>)}
                </ul>
              </div>
            </div>
            {p.documents?.length ? (
              <div>
                <div className="label mb-3">Documents</div>
                <div className="space-y-2">{p.documents.map((d) => <DocLink key={d.href + d.label} {...d} />)}</div>
              </div>
            ) : null}
            {p.links?.length ? (
              <div>
                <div className="label mb-3">External links</div>
                <div className="space-y-2">
                  {p.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between border border-ink/10 px-4 py-3 text-sm transition hover:border-racing">
                      {l.label} <ExternalLink size={14} className="text-racing" />
                    </a>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </aside>
      </div>

      <nav aria-label="More projects" className="container-x mt-16 grid gap-px border border-ink/10 bg-ink/10 sm:grid-cols-2">
        {[
          { p: prev, dir: "Previous", Icon: ArrowLeft },
          { p: next, dir: "Next", Icon: ArrowRight },
        ].map(({ p: x, dir, Icon }) => (
          <Link key={dir} href={`/projects/${x.slug}`} className={`group bg-carbon-900 p-6 transition hover:bg-carbon-850 ${dir === "Next" ? "sm:text-right" : ""}`}>
            <span className={`flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-silver ${dir === "Next" ? "sm:justify-end" : ""}`}>
              {dir === "Previous" && <Icon size={14} />} {dir} file {dir === "Next" && <Icon size={14} />}
            </span>
            <span className="mt-2 block font-display text-xl font-bold uppercase group-hover:text-racing">{x.title}</span>
          </Link>
        ))}
      </nav>
    </article>
  );
}
