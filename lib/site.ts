/** Main pages of the site — used by the navbar, footer and home-page tiles. */
export const pages = [
  { href: "/projects", code: "01", label: "Projects", description: "All projects, grouped by type." },
  { href: "/about", code: "02", label: "About Me", description: "Who I am, my thematic area and my journey." },
  { href: "/experience", code: "03", label: "Experience", description: "Conference, teaching, exchange, volunteering and internship." },
  { href: "/skills", code: "04", label: "Skills", description: "Research, management, accounting, analysis and languages." },
  { href: "/education", code: "05", label: "Education", description: "Degree, conference, publication and certifications." },
  { href: "/contact", code: "06", label: "Contact", description: "Email, LinkedIn, GitHub and a contact form." },
] as const;

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");
