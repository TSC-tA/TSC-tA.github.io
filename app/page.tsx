import { profile, research, projects, experience, education, skills, certificates, type Link, type Project } from "@/content/site";
import { Portrait, Strip } from "./mosaic";

const nav = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#certificates", label: "Certificates" },
  { href: "#contact", label: "Contact" },
];

const newTab = { target: "_blank", rel: "noopener noreferrer" };

const Links = ({ links }: { links?: Link[] }) =>
  links ? (
    <p className="links">
      {links.map((l) => (
        <a key={l.href} href={l.href} {...newTab}>{l.label}</a>
      ))}
    </p>
  ) : null;

function ProjectCard({ p }: { p: Project }) {
  return (
    <article>
      <div className="frame">
        <img src={p.image} alt={p.imageAlt} loading="lazy" />
      </div>
      <div className="copy">
        <h3>{p.title}</h3>
        <p className="meta">{p.meta}</p>
        <p>{p.text}</p>
        <p className="meta">{p.tools}</p>
        <Links links={p.links} />
      </div>
    </article>
  );
}

export default function Home() {
  const [lead, ...others] = projects;
  const longest = Math.max(...research.chart.bars.map((b) => b.value));

  return (
    <>
      <header className="top">
        <a href="#top" className="name">{profile.name}</a>
        <nav aria-label="Sections">
          {nav.map((n) => (
            <a key={n.href} href={n.href}>{n.label}</a>
          ))}
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div>
            <h1>{profile.name}</h1>
            <p className="intro">{profile.intro}</p>
            <p>{profile.about}</p>
            <p className="actions">
              <a className="button" href={profile.cv} {...newTab}>Open my CV</a>
              <a className="button quiet" href="#contact">Contact me</a>
            </p>
            <dl>
              <div><dt>Based in</dt><dd>{profile.location}</dd></div>
              <div><dt>Languages</dt><dd>{profile.languages}</dd></div>
            </dl>
          </div>
          <Portrait src={profile.photo} alt={`Portrait of ${profile.name}, smiling, on a pattern of coloured circles`} />
        </section>

        <section className="band research" id="work">
          <div className="wrap">
            <div>
              <h2>{research.title}</h2>
              <p className="meta">{research.meta}</p>
              <p>{research.text}</p>
              <figure>
                <figcaption>{research.chart.title}</figcaption>
                {research.chart.bars.map((b) => (
                  <div className="bar" key={b.label}>
                    <span>{b.label}</span>
                    <b>{b.value}</b>
                    <i style={{ width: `${(b.value / longest) * 100}%` }} />
                  </div>
                ))}
              </figure>
              <p className="meta">{research.note} {research.tools}.</p>
              <Links links={research.links} />
            </div>
            <img src={research.image} alt={research.imageAlt} loading="lazy" />
          </div>
        </section>

        <section className="band">
          <div className="wrap">
            <h2>Projects</h2>
            <div className="lead"><ProjectCard p={lead} /></div>
            <div className="trio">
              {others.map((p) => <ProjectCard key={p.title} p={p} />)}
            </div>
          </div>
        </section>

        <section className="band pink" id="experience">
          <div className="wrap split">
            <div>
              <h2>Experience</h2>
              <ol>
                {experience.map((e) => (
                  <li key={e.title}>
                    <p className="when">{e.when}</p>
                    <div>
                      <h3>{e.title}</h3>
                      <p className="meta">{e.place}</p>
                      <p>{e.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="side">
              <h2>Education</h2>
              {education.map((e) => (
                <div key={e.title}><h3>{e.title}</h3><p>{e.text}</p></div>
              ))}
              <h2>Skills</h2>
              {skills.map((s) => (
                <div key={s.title}><h3>{s.title}</h3><p>{s.text}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className="band" id="certificates">
          <div className="wrap">
            <h2>Certificates</h2>
            <ul className="certs">
              {certificates.map((c) => (
                <li key={c.title}>
                  <a href={c.href} {...newTab}>
                    <img src={c.image} alt="" loading="lazy" />
                    <h3>{c.title}</h3>
                  </a>
                  <p className="meta">{c.meta}</p>
                  {c.verify && <Links links={[{ label: "Verify on Credly", href: c.verify }]} />}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="contact" id="contact">
          <div>
            <h2>Have an internship in logistics or supply chain?</h2>
            <p>Email is the best way to reach me.</p>
            <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
            <Links
              links={[
                { label: "LinkedIn", href: profile.linkedin },
                { label: "GitHub", href: profile.github },
                { label: "CV", href: profile.cv },
              ]}
            />
          </div>
          <Strip />
        </section>
      </main>

      <footer>© {new Date().getFullYear()} {profile.name}</footer>
    </>
  );
}
