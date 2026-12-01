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
    "Engineering and Management Science student at Al Akhawayn University, with logistics and supply chain as my thematic area. I bring research, analysis and a management mindset to complex problems — and turn them into clear decisions.",

  /** Your thematic area — shown in the hero status panel and the profile section. */
  thematicArea: "Logistics & Supply Chain",
  thematicText:
    "Logistics and supply chain management is my thematic area: how materials, information and people move — and how engineering and good management make those flows faster, leaner and more reliable. Formula 1, where an entire team and its equipment cross the world race after race, is what drew me to it.",

  /** Degree progress — drives the circuit in the hero ("one sector = one semester"). Update each semester. */
  degree: {
    name: "B.Sc. Engineering & Management Science",
    completedSemesters: 4,
    currentSemester: 5,
    totalSemesters: 8,
  },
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
      "I'm an Engineering and Management Science student at Al Akhawayn University in Ifrane (GPA 3.71/4.00), with hands-on experience in research, accounting and teaching.",
      "I've completed four semesters and I'm now in my fifth. My work sits between engineering and management: as first author of a research paper presented orally at the INERG'26 conference (November 2026), I helped build a literature-based framework to prioritise nanoparticles for wastewater treatment, and I'm currently a Teaching Assistant for Physics 1 and 2. An Erasmus+ exchange in Rotterdam and an accounting internship complete the picture.",
    ],
    academic: "B.Sc. in Engineering and Management Science · Al Akhawayn University, Ifrane · Sept 2024 – 2028 (expected) · GPA 3.71/4.00",
    interests: ["Motorsport & Formula 1", "Logistics & supply chains", "Research", "International experience"],
    objectives:
      "Seeking internships and research opportunities in engineering, logistics and supply chain — roles where I can help improve how operations are planned and run.",
    specializations: ["Logistics & supply chain (thematic area)", "Engineering & management", "Research & analysis", "Accounting & financial records"],
    facts: [
      { label: "Base", value: "Marrakech · Ifrane" },
      { label: "Discipline", value: "Engineering & Management Science" },
      { label: "Languages", value: "AR · FR · EN" },
      { label: "Semester", value: "5 of 8 · GPA 3.71" },
    ],
  },

  /** Journey, oldest first — rendered like a racing career ladder. */
  journey: [
    { year: "2023", stage: "Karting", title: "Baccalauréat — Mention Très Bien", text: "Physical Sciences at Lamrani School, Marrakech." },
    { year: "2023–24", stage: "Junior formula", title: "Accounting internship", text: "Six months at Fiduciaire Al Manar, Marrakech — first professional experience." },
    { year: "2024", stage: "F3", title: "Al Akhawayn University", text: "Started the B.Sc. in Engineering and Management Science; joined the Hand in Hand Club. Four semesters completed, now in the fifth." },
    { year: "2026", stage: "F2", title: "Research, Erasmus+ & teaching", text: "First-author paper presented orally at INERG'26, Erasmus+ exchange in Rotterdam, Teaching Assistant for Physics 1 & 2." },
    { year: "Next", stage: "Formula 1", title: "Engineering · Logistics · Supply chain", text: "Internships and research in logistics and supply chain — my thematic area." },
  ],
};

export type Profile = typeof profile;
export const fullName = `${profile.firstName} ${profile.lastName}`;
