/**
 * ALL SITE CONTENT lives in this file. Edit text, add or remove items —
 * the page updates itself. Images go in /public/images, PDFs in /public/docs.
 */

export const profile = {
  name: "Chaima Saroukh",
  role: "Engineering & Management student",
  email: "saroukhchaima4@gmail.com",
  location: "Ifrane · Marrakech, Morocco",
  linkedin: "https://linkedin.com/in/chaima-saroukh-1b08a6425",
  github: "https://github.com/TSC-tA",
  cv: "/cv/cv.pdf",
  avatar: "/images/chaima.jpg",
  photo: "/images/chaima-halftone.jpg",
  siteUrl: "https://tsc-ta.github.io",
  available: "Open to internships",
  interests: ["Logistics", "Supply chain", "Formula 1", "Data analysis", "Research"],
};

export type Item = {
  title: string;
  meta: string;
  text?: string;
  tags?: string[];
  image?: string;
  links?: { label: string; href: string }[];
};

export const projects: Item[] = [
  {
    title: "StepFoot",
    meta: "Engineering design · Fall 2026",
    text: "A floor tile that turns footsteps into electricity. I built the mockup myself: 6 piezo discs, a rectifier circuit and an Arduino readout, then compared series vs. parallel wiring.",
    tags: ["Arduino", "Piezo", "Project management"],
    image: "/images/projects/stepfoot/mockup.jpg",
  },
  {
    title: "Expense Tracker",
    meta: "Web app · 2026",
    text: "Monthly budget app for AUI students, with charts and history.",
    tags: ["JavaScript", "Chart.js"],
    image: "/images/projects/expense/expense-tracker.jpg",
    links: [{ label: "Code", href: "https://github.com/TSC-tA/Expense_Tracker" }],
  },
  {
    title: "Healthcare Benchmark",
    meta: "Erasmus+ · Rotterdam · 2026",
    text: "Compared the Dutch and Moroccan healthcare systems in an international team.",
    tags: ["Benchmarking", "Teamwork"],
  },
];

export const papers: Item[] = [
  {
    title: "ML Framework for Selecting Biosynthesized Nanoparticles in Wastewater Treatment",
    meta: "INERG'26 · First author · Oral presentation",
    text: "179 studies, one ensemble model, validated on 17 external studies.",
    tags: ["Python", "XGBoost", "Streamlit"],
    image: "/images/projects/nanoparticle-ml/fig3-configuration-screen.png",
    links: [
      { label: "Paper", href: "/docs/saroukh-inerg26-ml-nanoparticles.pdf" },
      { label: "Certificate", href: "/docs/inerg26-certificate-of-participation.pdf" },
    ],
  },
];

/** "Data Lab" — data analysis work published on GitHub. */
export const dataLab: Item[] = [
  {
    title: "Sales Drivers",
    meta: "Regression · 400 stores",
    tags: ["Python", "statsmodels"],
    image: "/images/projects/sales/correlation-heatmap.png",
    links: [{ label: "GitHub", href: "https://github.com/TSC-tA/sales-drivers-analysis" }],
  },
  {
    title: "Internship Survey Stats",
    meta: "Statistics · 266 students",
    tags: ["Python", "pandas"],
    image: "/images/projects/internship/score-histogram.png",
    links: [{ label: "GitHub", href: "https://github.com/TSC-tA/internship-experience-statistics" }],
  },
];

export const certifications: Item[] = [
  {
    title: "Investment Banking Job Simulation",
    meta: "J.P. Morgan · Forage · Aug 2026",
    image: "/images/certs/jpmorgan-forage.jpg",
    links: [{ label: "View", href: "/images/certs/jpmorgan-forage.jpg" }],
  },
  {
    title: "Project Management Fundamentals",
    meta: "IBM SkillsBuild · Jun 2026",
    image: "/images/certs/ibm-project-management.jpg",
    links: [
      { label: "View", href: "/images/certs/ibm-project-management.jpg" },
      { label: "Verify", href: "https://www.credly.com/go/QTjCSg4M" },
    ],
  },
  {
    title: "Introduction to Regression Analysis",
    meta: "ZTM Academy · Jun 2026",
    image: "/images/certs/ztm-regression.jpg",
    links: [{ label: "View", href: "/images/certs/ztm-regression.jpg" }],
  },
  {
    title: "Oral Presenter — INERG'26",
    meta: "IET Conference · Nov 2026",
    image: "/images/certs/inerg26-certificate.jpg",
    links: [{ label: "View", href: "/docs/inerg26-certificate-of-participation.pdf" }],
  },
];

export const experience: Item[] = [
  {
    title: "Teaching Assistant",
    meta: "Al Akhawayn University · Part-time · 2026 – now",
    text: "Physics 1 & 2 — helping students and grading.",
  },
  {
    title: "Accounting Intern",
    meta: "Fiduciaire Al Manar · Marrakech · 6 months",
    text: "Bookkeeping in Topaze and client file analysis.",
  },
];
