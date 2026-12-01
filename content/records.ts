import type { RecordEntry } from "./types";

/**
 * CAREER RECORD — degrees, publications, certifications, courses, workshops, awards, competitions.
 * Certificates: add `image: { src: "/images/certs/x.jpg", alt: "..." }` to show it in a
 * lightbox, and/or `pdf: { label: "Certificate", href: "/docs/x.pdf" }` for a download.
 */
export const records: RecordEntry[] = [
  {
    id: "bsc-aui",
    kind: "Degree",
    title: "B.Sc. in Engineering and Management Science",
    issuer: "Al Akhawayn University",
    date: "Sept 2024 – 2028 (expected)",
    location: "Ifrane, Morocco",
    details: ["GPA: 3.71 / 4.00"],
  },
  {
    id: "bac",
    kind: "Degree",
    title: "Baccalauréat in Physical Sciences",
    issuer: "Lamrani School",
    date: "2023",
    location: "Marrakech, Morocco",
    details: ["Mention Très Bien"],
  },
  {
    id: "inerg26",
    kind: "Publication",
    title: "ML Framework for Selecting Biosynthesized Nanoparticles in Wastewater Treatment",
    issuer: "INERG 2026 — first & corresponding author",
    date: "2026",
    details: ["With A. Y. Nadane, A. Khaldoun, N. Arrousse"],
    pdf: { label: "Paper", href: "/docs/saroukh-inerg26-ml-nanoparticles.pdf", meta: "PDF" },
  },
  { id: "jpm", kind: "Certification", title: "Investment Banking Job Simulation", issuer: "J.P. Morgan (Forage)", date: "Aug 2026" },
  { id: "ibm-pm", kind: "Certification", title: "Project Management Fundamentals", issuer: "IBM SkillsBuild", date: "Jun 2026" },
  { id: "ztm-reg", kind: "Certification", title: "Introduction to Regression Analysis", issuer: "ZTM Academy", date: "Jun 2026" },
];
