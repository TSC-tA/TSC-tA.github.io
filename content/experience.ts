import type { Experience } from "./types";

/**
 * EXPERIENCE — "The Race History". Newest first.
 * Add an object to the array to add a "round" to the calendar.
 * `type` controls the flag colour and the filter chip.
 */
export const experiences: Experience[] = [
  {
    id: "inerg26",
    organization: "INERG'26 — International Network of Energy Transition & Renewable Generation (IET Conference)",
    role: "Oral Presenter",
    type: "Conference",
    location: "Al Akhawayn University, Ifrane",
    start: "Nov 23",
    end: "Nov 24, 2026",
    responsibilities: [
      "Presented the paper “Machine Learning Framework for Selecting High-Performance Biosynthesized Nanoparticles in Wastewater Treatment” (ID_195) in an oral session.",
      "Co-authored with Amina Yassmine Nadane, Asmae Khaldoun and Nadia Arrousse.",
    ],
    skills: ["Public speaking", "Scientific communication", "Research"],
    achievements: [],
    media: [{ src: "/images/certs/inerg26-certificate.jpg", alt: "INERG'26 certificate of participation", fit: "contain" }],
    documents: [{ label: "Certificate of participation — INERG'26", href: "/docs/inerg26-certificate-of-participation.pdf", meta: "PDF" }, { label: "Full paper (PDF)", href: "/docs/saroukh-inerg26-ml-nanoparticles.pdf", meta: "PDF" }],
  },
  {
    id: "ta-physics",
    organization: "Al Akhawayn University",
    role: "Teaching Assistant — Physics 1 & 2",
    type: "Professional",
    location: "Ifrane, Morocco",
    start: "Sept 2026",
    end: "Present",
    responsibilities: [
      "Help students understand course material in Physics 1 and Physics 2.",
      "Grade assignments and exams and give students feedback.",
    ],
    skills: ["Teaching", "Communication", "Physics", "Feedback"],
    achievements: [],
  },
  {
    id: "erasmus-rotterdam",
    organization: "Rotterdam University of Applied Sciences",
    role: "Erasmus+ Exchange Participant",
    type: "Exchange",
    location: "Rotterdam, Netherlands",
    start: "May 2026",
    end: "June 2026",
    responsibilities: [
      "Benchmarked the healthcare systems of Morocco and the Netherlands in an international program.",
      "Identified Dutch practices that could be relevant to Morocco.",
      "Collaborated with international students and faculty in a multicultural team.",
    ],
    skills: ["Benchmarking", "International teamwork", "Systems comparison"],
    achievements: [],
  },
  {
    id: "hand-in-hand",
    organization: "Hand in Hand Club, Al Akhawayn University",
    role: "Active Member",
    type: "Volunteering",
    location: "Ifrane, Morocco",
    start: "2024",
    end: "2026",
    responsibilities: [
      "Took part in charity caravans supporting communities in need.",
      "Organized and led games and activities for children during caravans.",
    ],
    skills: ["Event organization", "Leadership", "Community engagement"],
    achievements: [],
  },
  {
    id: "al-manar",
    organization: "Fiduciaire Al Manar",
    role: "Accounting Intern",
    type: "Internship",
    location: "Marrakech, Morocco",
    start: "2023",
    end: "2024 (6 months)",
    responsibilities: [
      "Recorded accounting entries using Topaze accounting software.",
      "Analyzed clients' financial records to assess their business situation.",
      "Worked with the accounting team on daily tasks and client files.",
    ],
    skills: ["Topaze", "Bookkeeping", "Financial analysis"],
    achievements: [],
  },
];
