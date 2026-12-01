import type { SkillGroup } from "./types";

/**
 * SKILLS — "Technical Telemetry". Skills come from the CV and the research paper.
 * `level` is 1–5 or null. All levels are null until YOU set them:
 *   1 = Foundations · 2 = Working · 3 = Proficient · 4 = Advanced · 5 = Expert
 * The radar chart appears once at least three channels have a rated skill.
 * Order matters: groups are shown in this order.
 */
export const levelLabels = ["Foundations", "Working", "Proficient", "Advanced", "Expert"] as const;

export const skillGroups: SkillGroup[] = [
  {
    id: "research",
    code: "R&D",
    title: "Research & Problem-Solving",
    description: "Structured, evidence-based and honest about limitations.",
    skills: [
      { name: "Literature review & data collection", level: null },
      { name: "Scientific writing (INERG’26 paper)", level: null },
      { name: "Validation & critical analysis of results", level: null },
      { name: "Benchmarking", level: null },
    ],
  },
  {
    id: "management",
    code: "MGT",
    title: "Engineering & Management",
    description: "Planning, organization and decision-making.",
    skills: [
      { name: "Project management fundamentals", level: null, note: "IBM" },
      { name: "Systems comparison", level: null },
      { name: "Multi-criteria decision support", level: null },
    ],
  },
  {
    id: "accounting",
    code: "ACC",
    title: "Accounting & Finance",
    description: "From a six-month accounting internship.",
    skills: [
      { name: "Bookkeeping entries", level: null },
      { name: "Analysis of financial records", level: null },
      { name: "Topaze accounting software", level: null },
    ],
  },
  {
    id: "analysis",
    code: "STA",
    title: "Statistics & Analysis",
    description: "Tools I use to support decisions.",
    skills: [
      { name: "Descriptive statistics", level: null },
      { name: "Regression analysis", level: null },
      { name: "Excel", level: null },
      { name: "Python for data analysis", level: null },
    ],
  },
  {
    id: "teaching",
    code: "COM",
    title: "Teaching & Communication",
    description: "Teaching Assistant for Physics 1 & 2.",
    skills: [
      { name: "Explaining technical concepts", level: null },
      { name: "Grading & giving feedback", level: null },
      { name: "Public speaking", level: null, note: "INERG’26 oral" },
    ],
  },
  {
    id: "teamwork",
    code: "TEAM",
    title: "Teamwork & Leadership",
    description: "Erasmus+ exchange and volunteering.",
    skills: [
      { name: "Multicultural teamwork", level: null },
      { name: "Organizing & leading activities", level: null },
      { name: "Community engagement", level: null },
    ],
  },
  {
    id: "languages",
    code: "LNG",
    title: "Languages",
    description: "CEFR levels.",
    skills: [
      { name: "Arabic", level: null, note: "Native" },
      { name: "French", level: null, note: "B2" },
      { name: "English", level: null, note: "B2" },
    ],
  },
];
