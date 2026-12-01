import type { SkillGroup } from "./types";

/**
 * SKILLS — "Technical Telemetry". Skills come from the CV and the research paper.
 * `level` is 1–5 or null. All levels are null until YOU set them:
 *   1 = Foundations · 2 = Working · 3 = Proficient · 4 = Advanced · 5 = Expert
 * The radar chart appears once at least three channels have a rated skill.
 * To add a channel (e.g. CAD or Logistics), copy a group and give it a 3-letter code.
 */
export const levelLabels = ["Foundations", "Working", "Proficient", "Advanced", "Expert"] as const;

export const skillGroups: SkillGroup[] = [
  {
    id: "data",
    code: "DAT",
    title: "Programming & Data Analysis",
    description: "Python data stack, notebooks and spreadsheets.",
    skills: [
      { name: "Python", level: null },
      { name: "pandas · numpy", level: null },
      { name: "matplotlib · seaborn", level: null },
      { name: "Jupyter Notebook", level: null },
      { name: "Excel", level: null },
    ],
  },
  {
    id: "stats",
    code: "STA",
    title: "Statistics & Modelling",
    description: "From descriptive statistics to regression.",
    skills: [
      { name: "Descriptive statistics", level: null },
      { name: "OLS regression (statsmodels)", level: null },
      { name: "Model evaluation — RMSE, MAE, MAPE", level: null },
    ],
  },
  {
    id: "ml",
    code: "ML",
    title: "Machine Learning",
    description: "Applied in the INERG 2026 research paper.",
    skills: [
      { name: "scikit-learn", level: null },
      { name: "Random Forest · XGBoost", level: null },
      { name: "Hyperparameter tuning (Optuna)", level: null },
      { name: "Conformal prediction intervals", level: null },
    ],
  },
  {
    id: "research",
    code: "R&D",
    title: "Research & Problem-Solving",
    description: "Evidence-based, honest about limitations.",
    skills: [
      { name: "Literature review & data curation", level: null },
      { name: "External validation", level: null },
      { name: "Multi-objective screening", level: null },
      { name: "Benchmarking", level: null },
    ],
  },
  {
    id: "web",
    code: "WEB",
    title: "Web & Tools",
    description: "Building small, useful applications.",
    skills: [
      { name: "HTML · CSS · JavaScript", level: null },
      { name: "Chart.js", level: null },
      { name: "Streamlit", level: null },
    ],
  },
  {
    id: "finance",
    code: "ACC",
    title: "Accounting & Management",
    description: "Financial records and project fundamentals.",
    skills: [
      { name: "Topaze accounting software", level: null },
      { name: "Bookkeeping entries", level: null },
      { name: "Project management fundamentals", level: null },
    ],
  },
  {
    id: "soft",
    code: "HUM",
    title: "Soft Skills",
    description: "Shown through teaching, exchange and volunteering.",
    skills: [
      { name: "Teaching & explaining", level: null },
      { name: "Multicultural teamwork", level: null },
      { name: "Organizing activities", level: null },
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
