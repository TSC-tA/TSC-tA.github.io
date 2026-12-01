/**
 * Content types — every section of the site is rendered from typed data
 * files in /content. Add, remove or reorder entries there; no component
 * changes are needed.
 */

export type LinkItem = { label: string; href: string };

export type Media = {
  /** Path under /public (e.g. "/images/projects/my-project/cover.jpg"). Leave undefined to show a blueprint placeholder. */
  src?: string;
  alt: string;
  caption?: string;
  /** "contain" for charts/diagrams (no cropping), "cover" (default) for photos. */
  fit?: "cover" | "contain";
};

export type DocumentFile = {
  label: string;
  /** Path under /public, e.g. "/docs/report.pdf" */
  href: string;
  /** e.g. "PDF · 2.4 MB" */
  meta?: string;
};

export type ProjectCategory =
  | "Research"
  | "Engineering"
  | "CAD & 3D Design"
  | "Logistics & Supply Chain"
  | "Data Analysis & Optimization"
  | "Academic"
  | "Personal";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  /** Free text, e.g. "Feb 2025 – Jun 2025" */
  date: string;
  duration?: string;
  /** Optional author line (for papers / team projects) */
  authors?: string;
  /** Optional context line, e.g. funding programme or course */
  context?: string;
  summary: string;
  /** Headline numbers shown as telemetry readouts on the card and page */
  metrics?: { label: string; value: string }[];
  problem?: string;
  objectives?: string[];
  methodology?: string[];
  tools: string[];
  contribution?: string;
  results: string[];
  /** Honest limitations — shown on the project page when present */
  limitations?: string[];
  cover?: Media;
  gallery?: Media[];
  documents?: DocumentFile[];
  links?: LinkItem[];
  featured?: boolean;
  /** Shows a "Template entry" badge — set to false (or delete) once you add real content. */
  placeholder?: boolean;
};

export type ExperienceType =
  | "Internship"
  | "Professional"
  | "Volunteering"
  | "Student Association"
  | "Leadership"
  | "Exchange"
  | "Conference"
  | "Competition";

export type Experience = {
  id: string;
  organization: string;
  role: string;
  type: ExperienceType;
  location: string;
  start: string;
  end: string;
  responsibilities: string[];
  skills: string[];
  achievements: string[];
  media?: Media[];
  documents?: DocumentFile[];
  placeholder?: boolean;
};

/** 1–5, or null when you have not set a level yet. Never auto-filled. */
export type SkillLevel = 1 | 2 | 3 | 4 | 5 | null;

export type Skill = { name: string; level: SkillLevel; note?: string };

export type SkillGroup = {
  id: string;
  title: string;
  code: string;
  description: string;
  skills: Skill[];
};

export type RecordKind = "Degree" | "Conference" | "Publication" | "Certification" | "Course" | "Workshop" | "Award" | "Competition";

export type RecordEntry = {
  id: string;
  kind: RecordKind;
  title: string;
  issuer: string;
  date: string;
  location?: string;
  details?: string[];
  credentialUrl?: string;
  /** Image of the certificate (shown in a lightbox) */
  image?: Media;
  /** Downloadable PDF of the certificate / transcript */
  pdf?: DocumentFile;
  placeholder?: boolean;
};
