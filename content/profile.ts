/**
 * PROFILE — identity, intro text, contact details and journey timeline.
 * Source: Chaima Saroukh's CV. Anything not in the CV is marked [in brackets].
 */

export const profile = {
  firstName: "Chaima",
  lastName: "Saroukh",
  /** Short tag shown in the nav and footer (like a driver code). 3 letters. */
  code: "SAR",
  /** "Car number" used as a visual detail. Change to any number you like. */
  number: "07",
  headline: "Engineering | Logistics | Innovation",
  intro:
    "Engineering and Management Science student at Al Akhawayn University. I use data — from regression models to machine learning — to turn messy real-world records into decisions you can act on.",
  location: "Marrakech, Morocco",
  email: "saroukhchaima4@gmail.com",
  linkedin: "https://linkedin.com/in/chaima-saroukh-1b08a6425",
  github: "https://github.com/TSC-tA",
  /** Replace /public/cv/cv.pdf (same file name) whenever your CV changes. */
  cvUrl: "/cv/cv.pdf",
  photo: "/images/profile.jpg" as string | undefined,
  /** Set this to your real domain once deployed (used for SEO + sitemap). */
  siteUrl: "https://tsc-ta.github.io",

  status: [
    { label: "Current status", value: "Open to opportunities", tone: "green" as const },
    { label: "Interests", value: "Engineering / Logistics / Supply Chain", tone: "neutral" as const },
    { label: "Focus", value: "Research / Innovation / Continuous Improvement", tone: "neutral" as const },
  ],

  about: {
    introduction: [
      "I'm an Engineering and Management Science student at Al Akhawayn University in Ifrane (GPA 3.71/4.00), with hands-on experience in accounting, data analysis and teaching.",
      "My work sits between engineering and management: I build data projects in Python and Excel, and recently led a research paper that uses machine learning to prioritise biosynthesised nanoparticles for wastewater treatment. I'm currently a Teaching Assistant for Physics 1 and 2.",
    ],
    academic: "B.Sc. in Engineering and Management Science · Al Akhawayn University, Ifrane · Sept 2024 – 2028 (expected) · GPA 3.71/4.00",
    interests: ["Motorsport & Formula 1", "Logistics & supply chains", "Data analysis", "Machine learning"],
    objectives:
      "Seeking internships and research opportunities in engineering, logistics and supply chain, where data analysis and modelling can improve how operations are planned and run.",
    specializations: ["Data analysis (Python, Excel)", "Statistics & regression", "Machine learning for engineering data", "Accounting & financial records"],
    facts: [
      { label: "Base", value: "Marrakech · Ifrane" },
      { label: "Discipline", value: "Engineering & Management Science" },
      { label: "Languages", value: "AR · FR · EN" },
      { label: "GPA", value: "3.71 / 4.00" },
    ],
  },

  /** Journey, oldest first — rendered like a racing career ladder. */
  journey: [
    { year: "2023", stage: "Karting", title: "Baccalauréat — Mention Très Bien", text: "Physical Sciences at Lamrani School, Marrakech." },
    { year: "2023–24", stage: "Junior formula", title: "Accounting internship", text: "Six months at Fiduciaire Al Manar, Marrakech — first professional experience." },
    { year: "2024", stage: "F3", title: "Al Akhawayn University", text: "Started the B.Sc. in Engineering and Management Science; joined the Hand in Hand Club." },
    { year: "2026", stage: "F2", title: "Research, Erasmus+ & teaching", text: "ML research paper (INERG 2026), Erasmus+ exchange in Rotterdam, Teaching Assistant for Physics 1 & 2." },
    { year: "Next", stage: "Formula 1", title: "Engineering · Logistics · Supply chain", text: "Internships and research where data drives operational decisions." },
  ],
};

export type Profile = typeof profile;
export const fullName = `${profile.firstName} ${profile.lastName}`;
