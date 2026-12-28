/**
 * ALL SITE CONTENT lives in this file. Edit text, add or remove items —
 * the page updates itself. Images go in /public/images, PDFs in /public/docs.
 */

export type Link = { label: string; href: string };

export const profile = {
  name: "Chaima Saroukh",
  intro:
    "Engineering and Management Science student at Al Akhawayn University, looking for an internship in logistics and supply chain.",
  about: "I like learning new things, working with data and watching Formula 1.",
  email: "saroukhchaima4@gmail.com",
  location: "Ifrane and Marrakech, Morocco",
  languages: "Arabic (native), French (B2), English (B2)",
  linkedin: "https://linkedin.com/in/chaima-saroukh-1b08a6425",
  github: "https://github.com/TSC-tA",
  cv: "/cv/cv.pdf",
  photo: "/images/chaima.jpg",
  siteUrl: "https://tsc-ta.github.io",
};

/** The one piece of work shown first and largest. */
export const research = {
  title: "Predicting which nanoparticles clean wastewater best",
  meta: "First author, oral presentation at INERG'26, November 2026",
  text: "Choosing a nanoparticle for a pollutant takes months of lab trials. I trained a Random Forest and XGBoost ensemble on published experiments to narrow the search, then tested it on 17 studies it had never seen.",
  chart: {
    title: "Average error on the 17 new studies, in percentage points (lower is better)",
    bars: [
      { label: "Our model", value: 5.77 },
      { label: "Always guessing the median", value: 12.4 },
    ],
  },
  note: "Built from 179 published experimental records. Valid for removal efficiencies above 70%.",
  tools: "Python, XGBoost, Streamlit",
  image: "/images/projects/nanoparticle-ml/fig2-external-validation.png",
  imageAlt: "Scatter plot of predicted against actual removal efficiency for 17 external studies, all within 15% of the line",
  links: [
    { label: "Read the paper", href: "/docs/saroukh-inerg26-ml-nanoparticles.pdf" },
    { label: "Certificate", href: "/docs/inerg26-certificate-of-participation.pdf" },
  ] as Link[],
};

export type Project = {
  title: string;
  meta: string;
  text: string;
  tools: string;
  image: string;
  imageAlt: string;
  links?: Link[];
};

/** The first project is shown large; the others sit in a row below it. */
export const projects: Project[] = [
  {
    title: "StepFoot, a floor tile that makes electricity",
    meta: "Engineering design, fall 2026",
    text: "Footsteps press on piezo discs, and the discs produce a current. I built the mockup myself with 6 discs, a rectifier circuit and an Arduino readout, then compared series and parallel wiring.",
    tools: "Arduino, piezo sensors, project management",
    image: "/images/projects/stepfoot/mockup.jpg",
    imageAlt: "StepFoot mockup: six brass piezo discs wired to an Arduino, a breadboard and a small display",
  },
  {
    title: "What drives sales in 400 stores",
    meta: "Regression analysis",
    text: "Of all the factors I tested, only hours worked per worker significantly predicted a store's annual sales.",
    tools: "Python, statsmodels",
    image: "/images/projects/sales/correlation-heatmap.png",
    imageAlt: "Correlation heatmap of store sales variables",
    links: [{ label: "Code on GitHub", href: "https://github.com/TSC-tA/sales-drivers-analysis" }],
  },
  {
    title: "How 266 students rate their internships",
    meta: "Survey statistics",
    text: "The median score was 4.07 out of 5, with 16 unusually low scores that stand apart from the rest.",
    tools: "Python, pandas",
    image: "/images/projects/internship/score-histogram.png",
    imageAlt: "Histogram of internship experience scores, peaking around 4 out of 5",
    links: [{ label: "Code on GitHub", href: "https://github.com/TSC-tA/internship-experience-statistics" }],
  },
  {
    title: "Expense tracker for AUI students",
    meta: "Web app, 2026",
    text: "A monthly budget app with a spending chart and a history of past months, saved in the browser.",
    tools: "JavaScript, Chart.js",
    image: "/images/projects/expense/expense-tracker.jpg",
    imageAlt: "Expense tracker screen with a form and a doughnut chart",
    links: [{ label: "Code on GitHub", href: "https://github.com/TSC-tA/Expense_Tracker" }],
  },
];

export const experience = [
  {
    when: "Sept 2026 to now",
    title: "Teaching Assistant, Physics 1 and 2",
    place: "Al Akhawayn University, Ifrane (part-time)",
    text: "I help students understand the course, grade their work and give feedback.",
  },
  {
    when: "May to June 2026",
    title: "Erasmus+ exchange, healthcare benchmark",
    place: "Rotterdam University of Applied Sciences, Netherlands",
    text: "In an international team, I compared the Dutch and Moroccan healthcare systems and looked for practices Morocco could use.",
  },
  {
    when: "2023 to 2024, 6 months",
    title: "Accounting Intern",
    place: "Fiduciaire Al Manar, Marrakech",
    text: "I recorded entries in Topaze and analysed client files.",
  },
];

export const education = [
  {
    title: "B.Sc. in Engineering and Management Science",
    text: "Al Akhawayn University, 2024 to 2028 (expected). GPA 3.71 out of 4.",
  },
  {
    title: "Baccalauréat in Physical Sciences",
    text: "Lamrani School, Marrakech, 2023. Mention Très Bien.",
  },
];

export const skills = [
  { title: "Data", text: "Python (pandas, scikit-learn, statsmodels), Excel, regression" },
  { title: "Web", text: "HTML, CSS, JavaScript" },
  { title: "Accounting", text: "Topaze, bookkeeping" },
];

export const certificates = [
  {
    title: "Investment Banking Job Simulation",
    meta: "J.P. Morgan on Forage, Aug 2026",
    image: "/images/certs/jpmorgan-forage.jpg",
    href: "/images/certs/jpmorgan-forage.jpg",
  },
  {
    title: "Project Management Fundamentals",
    meta: "IBM SkillsBuild, Jun 2026",
    image: "/images/certs/ibm-project-management.jpg",
    href: "/images/certs/ibm-project-management.jpg",
    verify: "https://www.credly.com/go/QTjCSg4M",
  },
  {
    title: "Introduction to Regression Analysis",
    meta: "ZTM Academy, Jun 2026",
    image: "/images/certs/ztm-regression.jpg",
    href: "/images/certs/ztm-regression.jpg",
  },
  {
    title: "Oral presenter, INERG'26",
    meta: "IET conference, Nov 2026",
    image: "/images/certs/inerg26-certificate.jpg",
    href: "/docs/inerg26-certificate-of-participation.pdf",
  },
];
