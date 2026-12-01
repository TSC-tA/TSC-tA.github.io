import Image from "next/image";
import { User, Target, GraduationCap, Sparkles, Crosshair, Truck } from "lucide-react";
import { profile, fullName } from "@/content/profile";
import { SectionHeader } from "./primitives";
import { Reveal } from "./ui";

export default function About() {
  const a = profile.about;
  return (
    <section id="driver" className="relative border-t border-ink/10 py-24 md:py-32">
      <div className="container-x">
        <SectionHeader code="01" eyebrow="Driver profile" title={<>The person<br />behind the wheel</>} intro="Background, interests and where I am heading next." />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Driver card */}
          <Reveal className="lg:col-span-4">
            <div className="panel ticks overflow-hidden">
              <div className="relative aspect-[4/5] bg-gradient-to-b from-carbon-800 to-carbon-950">
                {profile.photo ? (
                  <Image src={profile.photo} alt={`Portrait of ${fullName}`} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover" />
                ) : (
                  <div className="grid-bg-fine absolute inset-0 grid place-items-center">
                    <div className="flex flex-col items-center gap-3 text-silver">
                      <User size={64} strokeWidth={1} />
                      <span className="font-mono text-[10px] uppercase tracking-wider">Profile photo placeholder</span>
                    </div>
                  </div>
                )}
                <span className="absolute left-4 top-4 font-display text-7xl font-extrabold italic leading-none text-ink/10">{profile.number}</span>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-carbon-950 to-transparent p-5 pt-16">
                  <div className="font-display text-3xl font-bold uppercase leading-none">{profile.firstName}</div>
                  <div className="font-display text-3xl font-bold uppercase leading-none text-racing">{profile.lastName}</div>
                </div>
              </div>
              <div className="kerb h-1.5" aria-hidden />
              <dl className="grid grid-cols-2">
                {a.facts.map((f, i) => (
                  <div key={f.label} className={`border-ink/10 p-4 ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b" : ""}`}>
                    <dt className="label text-[10px]">{f.label}</dt>
                    <dd className="mt-1 text-sm text-paper">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <div className="grid gap-6 lg:col-span-8">
            <Reveal className="space-y-4 text-lg leading-relaxed text-silver-300">
              {a.introduction.map((p, i) => (
                <p key={i} className={i === 0 ? "text-xl text-paper" : ""}>
                  {p}
                </p>
              ))}
            </Reveal>

            <Reveal className="relative overflow-hidden border border-racing/30 bg-carbon-850 p-6">
              <div className="absolute inset-y-0 left-0 w-1 bg-racing" aria-hidden />
              <div className="mb-2 flex flex-wrap items-center gap-3">
                <Truck size={16} className="text-racing" />
                <span className="label text-racing">Thematic area</span>
              </div>
              <h3 className="font-badge text-xl uppercase leading-tight sm:text-2xl">{profile.thematicArea}</h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-silver-300">{profile.thematicText}</p>
            </Reveal>

            <div className="grid gap-px border border-ink/10 bg-ink/10 sm:grid-cols-2">
              {[
                { icon: GraduationCap, title: "Academic background", body: <p>{a.academic}</p> },
                { icon: Target, title: "Career objectives", body: <p>{a.objectives}</p> },
                {
                  icon: Crosshair,
                  title: "Areas of specialization",
                  body: (
                    <ul className="flex flex-wrap gap-2">
                      {a.specializations.map((s) => (
                        <li key={s} className="chip">{s}</li>
                      ))}
                    </ul>
                  ),
                },
                {
                  icon: Sparkles,
                  title: "Personal interests",
                  body: (
                    <ul className="flex flex-wrap gap-2">
                      {a.interests.map((s) => (
                        <li key={s} className="chip">{s}</li>
                      ))}
                    </ul>
                  ),
                },
              ].map(({ icon: Icon, title, body }, i) => (
                <Reveal key={title} delay={i * 60} className="bg-carbon-900 p-6">
                  <div className="mb-3 flex items-center gap-2">
                    <Icon size={16} className="text-racing" />
                    <h3 className="label text-paper">{title}</h3>
                  </div>
                  <div className="text-sm leading-relaxed text-silver-300">{body}</div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Career ladder timeline */}
        <div className="mt-20">
          <Reveal className="mb-8 flex items-center justify-between">
            <h3 className="font-display text-2xl font-bold uppercase tracking-wide">The journey</h3>
            <span className="label hidden sm:block">Junior categories → Formula 1</span>
          </Reveal>
          <ol className={`relative grid gap-8 md:gap-4 ${profile.journey.length === 4 ? "md:grid-cols-4" : "md:grid-cols-5"}`}>
            <div className="absolute left-[7px] top-2 h-full w-px bg-ink/15 md:left-0 md:top-[7px] md:h-px md:w-full" aria-hidden />
            {profile.journey.map((j, i) => {
              const last = i === profile.journey.length - 1;
              return (
                <Reveal as="li" key={i} delay={i * 80} className="relative pl-8 md:pl-0 md:pt-8">
                  <span className={`absolute left-0 top-1 h-[15px] w-[15px] border-2 md:top-0 ${last ? "chequer border-paper bg-carbon-900" : "border-racing bg-carbon-900"}`} aria-hidden />
                  <div className="font-mono text-[11px] uppercase tracking-wider text-racing">{j.year} · {j.stage}</div>
                  <div className="mt-2 font-display text-lg font-semibold uppercase leading-tight">{j.title}</div>
                  <p className="mt-2 text-sm leading-relaxed text-silver">{j.text}</p>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
