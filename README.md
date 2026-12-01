# F1 × Logistics Engineering Portfolio

Next.js 15 (App Router) · React 19 · Tailwind CSS 3 · Lucide icons · static export for GitHub Pages.

## Run
```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```
Deploy: push to GitHub and import into Vercel (zero config), or any Node host.

## Edit your content — no component changes needed
| What | File |
|---|---|
| Pages: home tiles, /projects, /projects/category/<type>, /about, /experience, /skills, /education, /contact — new project categories get a tile automatically |  |
| Name, intro, thematic area, degree progress (semesters), contact links, about, journey | `content/profile.ts` |
| Projects (cards + auto-generated `/projects/<slug>` pages) | `content/projects.ts` |
| Internships, volunteering, associations, competitions… | `content/experience.ts` |
| Skills (levels 1–5 or `null`, never auto-filled) | `content/skills.ts` |
| Degrees, certifications, courses, awards | `content/records.ts` |

- **CV:** replace `public/cv/cv.pdf` (keep the name).
- **Photo:** add `public/images/profile.jpg`, set `photo: "/images/profile.jpg"` in `profile.ts`.
- **Images / PDFs:** put files in `public/images/...` and `public/docs/...`, reference them by path (`/images/...`). Missing images render as blueprint placeholders.
- **Template badges:** every placeholder entry has `placeholder: true` — delete it once the entry is real.
- **Domain / SEO:** set `siteUrl` in `profile.ts` (used for canonical URLs, sitemap, robots, Open Graph).
- **Contact form:** works out of the box via the visitor's mail client. For direct delivery set `NEXT_PUBLIC_FORM_ENDPOINT` (e.g. a Formspree URL) in `.env.local` / your host.
