import { profile, projects, papers, dataLab, certifications, experience, type Item } from "@/content/site";

const nav = [
  { href: "#projects", label: "Projects" },
  { href: "#research", label: "Research" },
  { href: "#data-lab", label: "Data Lab" },
  { href: "#certificates", label: "Certificates" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

/* ---------- small icons (pixel-ish, inline so nothing extra loads) ---------- */
const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
    <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
  </svg>
);
const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
    <path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.5H3.5V9h3.6v11.5ZM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0Z" />
  </svg>
);
const MailIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
    <rect x="2" y="4" width="20" height="16" />
    <path d="m2 6 10 7 10-7" />
  </svg>
);

const socials = [
  { href: profile.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
  { href: profile.github, label: "GitHub", Icon: GitHubIcon },
  { href: `mailto:${profile.email}`, label: "Email", Icon: MailIcon },
];

const isExternal = (href: string) => href.startsWith("http");
const ext = (href: string) => (isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : { target: "_blank" });

/* ---------- building blocks ---------- */
function Title({ id, children, count }: { id: string; children: string; count: number }) {
  return (
    <div id={id} className="flex items-end justify-between pb-4 pt-14">
      <h2 className="font-pixel text-5xl font-bold leading-none sm:text-6xl">{children}</h2>
      <span className="font-pixel text-xl">[{String(count).padStart(2, "0")}]</span>
    </div>
  );
}

function Card({ item, compact, wide }: { item: Item; compact?: boolean; wide?: boolean }) {
  return (
    <article className={`card flex h-full flex-col ${wide ? "sm:grid sm:grid-cols-2" : ""}`}>
      {item.image && (
        <div className={`border-b-[3px] border-ink bg-white ${wide ? "sm:grid sm:place-items-center sm:border-b-0 sm:border-r-[3px]" : ""}`}>
          <img src={item.image} alt={item.title} loading="lazy" className="aspect-[16/10] w-full object-contain p-2" />
        </div>
      )}
      <div className={`flex flex-1 flex-col gap-2 ${compact ? "p-4" : "p-5"}`}>
        <p className="text-[11px] uppercase tracking-wide opacity-70">{item.meta}</p>
        <h3 className="text-base font-bold leading-snug">{item.title}</h3>
        {item.text && <p className="text-sm leading-relaxed">{item.text}</p>}
        {item.tags && (
          <div className="mt-1 flex flex-wrap gap-1.5">
            {item.tags.map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
        )}
        {item.links && (
          <div className="mt-auto flex flex-wrap gap-2 pt-3">
            {item.links.map((l) => (
              <a key={l.href} href={l.href} {...ext(l.href)} className="btn">
                {l.label} ↗
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

/* ---------- page ---------- */
export default function Home() {
  return (
    <div className="mx-auto max-w-[1180px] px-4 py-6 sm:px-6 lg:py-10">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-10">
        {/* LEFT — sticky identity column */}
        <aside className="flex flex-col gap-6 lg:sticky lg:top-10 lg:self-start">
          <header className="card">
            <div className="flex items-center gap-3 p-4">
              <img src={profile.avatar} alt={profile.name} className="h-14 w-14 rounded-full border-[3px] border-ink object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-lg font-bold">{profile.name}</p>
                <p className="text-xs opacity-70">{profile.role}</p>
              </div>
              <details className="relative">
                <summary className="cursor-pointer p-2 text-2xl leading-none" aria-label="Menu">≡</summary>
                <nav className="card absolute right-0 z-20 mt-2 w-48 p-2 shadow-[4px_4px_0_#141210]">
                  {nav.map((n) => (
                    <a key={n.href} href={n.href} className="block px-3 py-2 text-sm font-bold hover:bg-orange">
                      {n.label}
                    </a>
                  ))}
                </nav>
              </details>
            </div>
            <div className="flex items-center justify-between bg-ink px-4 py-2 text-cream">
              <span className="flex items-center gap-2 text-xs">
                <span className="blink h-2 w-2 bg-live" /> {profile.available}
              </span>
              <span className="flex gap-2">
                {socials.map(({ href, label, Icon }) => (
                  <a key={label} href={href} {...ext(href)} aria-label={label} className="grid h-7 w-7 place-items-center rounded-full bg-orange text-ink transition hover:bg-cream">
                    <Icon />
                  </a>
                ))}
              </span>
            </div>
          </header>

          <figure className="card group relative overflow-hidden p-3">
            <div className="relative overflow-hidden border-[3px] border-ink">
              <img src={profile.photo} alt={`Portrait of ${profile.name}`} className="aspect-square w-full object-cover" />
              <img src={profile.avatar} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </div>
          </figure>
        </aside>

        {/* RIGHT — content */}
        <main>
          <section className="card p-5 sm:p-6">
            <p className="text-sm leading-relaxed sm:text-base">
              I&apos;m Chaima, an Engineering &amp; Management Science student at Al Akhawayn University.{" "}
              I <span className="hl">love to learn</span> new things — and I&apos;m looking for{" "}
              <a href="#contact" className="hl">internships</a> in <b>logistics</b>. Big <b>Formula 1</b> fan.
            </p>
            <div className="mt-5 flex flex-wrap justify-between gap-2 border-t-[3px] border-ink bg-orange -mx-5 -mb-5 px-5 py-2 text-[11px] sm:-mx-6 sm:-mb-6 sm:px-6">
              <span>⌖ {profile.location}</span>
              <a href={`mailto:${profile.email}`} className="hover:underline">{profile.email}</a>
            </div>
          </section>

          <section className="pixel mt-6 p-6">
            <p className="mb-4 text-[11px] uppercase tracking-widest text-orange">Interested in</p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm sm:grid-cols-3">
              {profile.interests.map((i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="h-2 w-2 bg-orange" /> {i}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex justify-end gap-2">
              <a href={profile.cv} {...ext(profile.cv)} className="btn-dark">CV ↓</a>
              <a href={`mailto:${profile.email}`} className="btn-dark">Get in touch</a>
            </div>
          </section>

          <Title id="projects" count={projects.length}>Projects</Title>
          <div className="grid gap-5 sm:grid-cols-2">
            {projects.map((p) => (
              <Card key={p.title} item={p} />
            ))}
          </div>

          <Title id="research" count={papers.length}>Research</Title>
          <div className="grid gap-5">
            {papers.map((p) => (
              <Card key={p.title} item={p} wide />
            ))}
          </div>

          <Title id="data-lab" count={dataLab.length}>Data Lab</Title>
          <div className="grid gap-5 sm:grid-cols-2">
            {dataLab.map((p) => (
              <Card key={p.title} item={p} compact />
            ))}
          </div>
          <a href={profile.github} {...ext(profile.github)} className="btn mt-5">
            <GitHubIcon /> All my code on GitHub ↗
          </a>

          <Title id="certificates" count={certifications.length}>Certificates</Title>
          <ul className="card divide-y-[3px] divide-ink">
            {certifications.map((c) => (
              <li key={c.title} className="flex items-center justify-between gap-3 p-4">
                <div>
                  <p className="text-sm font-bold">{c.title}</p>
                  <p className="text-[11px] uppercase opacity-70">{c.meta}</p>
                </div>
                {c.links?.map((l) => (
                  <a key={l.href} href={l.href} {...ext(l.href)} className="btn shrink-0">{l.label} ↗</a>
                ))}
              </li>
            ))}
          </ul>

          <Title id="experience" count={experience.length}>Experience</Title>
          <div className="grid gap-5 sm:grid-cols-2">
            {experience.map((e) => (
              <Card key={e.title} item={e} />
            ))}
          </div>

          <section id="contact" className="pixel mt-14 p-8 text-center">
            <h2 className="font-pixel text-4xl font-bold text-orange sm:text-5xl">Let&apos;s talk</h2>
            <p className="mx-auto mt-3 max-w-sm text-sm">Open to internships in logistics &amp; supply chain.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {socials.map(({ href, label, Icon }) => (
                <a key={label} href={href} {...ext(href)} className="btn-dark">
                  <Icon /> {label}
                </a>
              ))}
            </div>
          </section>

          <footer className="py-8 text-center text-[11px]">© {new Date().getFullYear()} {profile.name}</footer>
        </main>
      </div>
    </div>
  );
}
