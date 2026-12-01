import type { Project, ProjectCategory } from "./types";

/**
 * PROJECTS — "The Engineering Garage".
 * Each entry gets a card (with filter + search) and its own page at /projects/<slug>.
 * To add a project, copy an object, give it a unique slug and fill the fields.
 * Optional fields (problem, objectives, methodology, metrics, limitations…) are
 * simply hidden when left out. Images → /public/images/..., PDFs → /public/docs/...
 */

export const projectCategories: ProjectCategory[] = [
  "Research",
  "Engineering",
  "CAD & 3D Design",
  "Logistics & Supply Chain",
  "Data Analysis",
  "Academic",
  "Personal",
];

const fig = (file: string) => `/images/projects/nanoparticle-ml/${file}`;

export const projects: Project[] = [
  {
    slug: "ml-nanoparticle-selection",
    title: "Machine Learning Framework for Selecting Biosynthesized Nanoparticles in Wastewater Treatment",
    category: "Research",
    date: "Nov 2026",
    authors: "Chaima Saroukh (first & corresponding author), Amina Yassmine Nadane, Asmae Khaldoun, Nadia Arrousse — Al Akhawayn University in Ifrane",
    context: "Presented orally at INERG'26 (IET Conference), 23–24 Nov 2026, Al Akhawayn University · Developed as part of the AFRETEC Network (Carnegie Mellon University Africa, supported by the Mastercard Foundation)",
    summary:
      "Can published experiments alone narrow the months-long search for the right nanoparticle adsorbent? A literature-mined database and a Random Forest–XGBoost ensemble that predicts removal efficiency of iron-oxide nanoparticles, validated on 17 external studies.",
    metrics: [
      { label: "Literature records", value: "179" },
      { label: "Internal test R²", value: "0.73" },
      { label: "External MAE", value: "5.77 pts" },
      { label: "vs. median baseline", value: "12.4 pts" },
    ],
    problem:
      "Selecting a nanoparticle adsorbent for a given pollutant usually takes months of trial-and-error synthesis and batch testing. Hundreds of relevant studies exist, but they are scattered across journals, report different variables and favour good results. Machine learning had been applied to biochar and activated-carbon adsorption data — not to biosynthesised iron-oxide nanoparticles, a promising low-cost option for resource-limited settings.",
    objectives: [
      "Build a standardised database of published iron-oxide nanoparticle adsorption experiments.",
      "Test whether a model trained on literature data can predict removal efficiency (RE%) well enough to prioritise lab testing.",
      "Validate on external studies against a trivial baseline, and identify where the model is not reliable.",
      "Screen candidate configurations for efficiency vs. synthesis complexity and package the model as a decision-support tool.",
    ],
    methodology: [
      "Searched Web of Science, Scopus, PubMed and Google Scholar; compiled 179 records (21 standardised fields) from 134 publications — 103 report RE% and form the modelling set.",
      "Assessed completeness and bias: 84.4% green synthesis, ~40% of RE% values near 100%. Features below 40% completeness (BET area, zeta potential, contact time) were excluded; skewed features log-transformed and median-imputed.",
      "Trained Random Forest, Gradient Boosting and SVR baselines on raw RE% (80/20 split stratified by pollutant) — all reached test R² ≤ 0.14.",
      "Transformed the target to ln(100 − RE% + 1) to address the ceiling effect, added interaction features (pH × pollutant, dose/concentration, size × family), and tuned RF and XGBoost with Optuna (100 trials, 5-fold CV).",
      "Combined RF (0.45) and XGBoost (0.55) in a weighted ensemble; evaluated on 17 external studies with split-conformal prediction intervals and bootstrap confidence intervals.",
      "Screened 300+ randomly sampled configurations with non-dominance sorting on predicted RE%, qmax and a synthesis complexity index (2–10); built a Streamlit decision-support app.",
    ],
    tools: ["Literature databases (Web of Science, Scopus)", "Python", "scikit-learn", "XGBoost", "Streamlit"],
    contribution:
      "First and corresponding author. Co-authored with Amina Yassmine Nadane, Asmae Khaldoun and Nadia Arrousse at Al Akhawayn University.",
    results: [
      "Presented as an oral presentation at INERG'26 — International Network of Energy Transition & Renewable Generation (IET Conference), 23–24 November 2026.",
      "Target transformation lifted Random Forest test R² from 0.14 to 0.61; the RF–XGBoost ensemble reached R² 0.73 with MAE 11.1 points on the internal test split.",
      "On 17 external studies: MAE 5.77 points and RMSE 6.49 — about half the error of a median predictor (12.4). All 17 predictions within ±15 points, 15 within ±10.",
      "Configuration screen identified three low-complexity green set-ups (C ≤ 3): F. officinalis Fe₃O₄ → Pb²⁺ (99%), P. pavonica Fe₃O₄ → Congo Red (95%), L. foveolarum → phosphate/nitrate (92%).",
      "Streamlit tool returns a prediction with a 95% interval (≈ ±11 points) in under 0.1 s, and flags predictions below 70% as outside the validated range.",
    ],
    limitations: [
      "Validated only for removal efficiencies of 71–100%; the literature is positively biased and low-efficiency results are almost absent.",
      "Two of the 17 external studies also appear in the modelling set, and conformal intervals were calibrated on the same studies.",
      "Important surface descriptors (BET area, zeta potential) were too rarely reported to include. The tool prioritises lab testing — it does not replace it.",
    ],
    cover: { src: fig("fig3-configuration-screen.png"), alt: "Configuration screen: predicted removal efficiency vs synthesis complexity for 300+ candidates", fit: "contain" },
    gallery: [
      { src: fig("fig1-pipeline.png"), alt: "End-to-end ML pipeline diagram", caption: "End-to-end pipeline — all 179 records from the published literature", fit: "contain" },
      { src: fig("fig2-external-validation.png"), alt: "Measured vs predicted removal efficiency on 17 external studies", caption: "External validation on 17 studies — measured vs predicted RE%, ±15-point band", fit: "contain" },
      { src: fig("fig3-configuration-screen.png"), alt: "Configuration screen scatter plot", caption: "Configuration screen — predicted RE% vs synthesis complexity, coloured by qmax", fit: "contain" },
      { src: "/images/certs/inerg26-certificate.jpg", alt: "INERG'26 certificate of participation", caption: "Certificate of participation — oral presentation at INERG'26", fit: "contain" },
    ],
    documents: [
      { label: "Full paper — INERG'26 (PDF)", href: "/docs/saroukh-inerg26-ml-nanoparticles.pdf", meta: "PDF · 6 pages" },
      { label: "Certificate of participation — INERG'26", href: "/docs/inerg26-certificate-of-participation.pdf", meta: "PDF" },
    ],
    featured: true,
  },
  {
    slug: "sales-drivers-analysis",
    title: "Sales Drivers Analysis",
    category: "Data Analysis",
    date: "Jun 2026",
    summary:
      "An OLS regression model identifying the drivers of annual sales across 400 Dutch men's fashion stores, evaluated with RMSE, MAE and MAPE.",
    metrics: [
      { label: "Stores", value: "400" },
      { label: "Significant predictor", value: "p < 0.001" },
    ],
    tools: ["Python", "pandas", "statsmodels", "scikit-learn"],
    contribution: "Individual project.",
    results: [
      "Built an OLS regression model to identify the drivers of annual sales across 400 Dutch men's fashion stores.",
      "Found hours worked per worker to be the only significant predictor (p < 0.001).",
      "Evaluated the model with RMSE, MAE and MAPE.",
    ],
    cover: { src: "/images/projects/sales/correlation-heatmap.png", alt: "Correlation heatmap of store sales variables", caption: "Correlation matrix of the store variables — hours worked per worker correlate most with sales (0.55)", fit: "contain" },
    gallery: [{ src: "/images/projects/sales/correlation-heatmap.png", alt: "Correlation heatmap of store sales variables", caption: "Correlation matrix of the store variables", fit: "contain" }],
    links: [{ label: "GitHub repository", href: "https://github.com/TSC-tA/sales-drivers-analysis" }],
    featured: true,
  },
  {
    slug: "internship-experience-statistics",
    title: "Internship Experience Statistics",
    category: "Research",
    date: "Sep 2026",
    summary:
      "Descriptive statistics on survey data from 266 vocational students about internship quality and perceived employability — preparation for a survey of AUI students' internships.",
    metrics: [
      { label: "Respondents", value: "266" },
      { label: "Median score", value: "4.07 / 5" },
      { label: "Outliers (IQR)", value: "16" },
    ],
    tools: ["Python", "pandas", "matplotlib"],
    contribution: "Individual project, built as preparation for my own survey of AUI students' internships.",
    results: [
      "Analysed survey data from 266 vocational students on internship quality and perceived employability.",
      "Used quartiles, skewness and the IQR rule to show a median score of 4.07/5 and detect 16 low-scoring outliers.",
    ],
    cover: { src: "/images/projects/internship/score-histogram.png", alt: "Histogram of internship experience scores", fit: "contain" },
    gallery: [
      { src: "/images/projects/internship/score-histogram.png", alt: "Histogram of internship experience scores", caption: "Internship experience score of all 266 students (1–5)", fit: "contain" },
      { src: "/images/projects/internship/score-boxplot.png", alt: "Box plot of average scores with outliers", caption: "Box plot — median 4.07, low-scoring outliers below the lower whisker", fit: "contain" },
    ],
    links: [{ label: "GitHub repository", href: "https://github.com/TSC-tA/internship-experience-statistics" }],
  },
  {
    slug: "expense-tracker",
    title: "Monthly Expense Tracker for AUI Students",
    category: "Personal",
    date: "Nov 2025 – Jun 2026",
    summary:
      "A responsive web app to track monthly expenses across six categories, with a doughnut-chart breakdown and browsing of past months.",
    metrics: [
      { label: "Categories", value: "6" },
      { label: "Storage", value: "localStorage" },
    ],
    tools: ["HTML", "CSS", "JavaScript", "Chart.js"],
    contribution: "Individual project.",
    results: [
      "Built a responsive web app to track monthly expenses across 6 categories with a doughnut-chart breakdown.",
      "Saved data in the browser with localStorage and added a month and year selector to browse past periods.",
    ],
    cover: { src: "/images/projects/expense/expense-tracker.jpg", alt: "Screenshot of the Monthly Expense Tracker with a doughnut chart", fit: "contain" },
    gallery: [{ src: "/images/projects/expense/expense-tracker.jpg", alt: "Screenshot of the Monthly Expense Tracker", caption: "The app with a few demo entries", fit: "contain" }],
    links: [{ label: "GitHub repository", href: "https://github.com/TSC-tA/Expense_Tracker" }],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** One page per category: /projects/category/<slug>. Text shown on the tiles and category pages. */
export const categoryInfo: Record<ProjectCategory, { slug: string; title: string; description: string }> = {
  Research: { slug: "research", title: "Research Projects", description: "Research questions, literature and validated results." },
  Engineering: { slug: "engineering", title: "Engineering Projects", description: "Systems designed, built or improved." },
  "CAD & 3D Design": { slug: "cad", title: "CAD & 3D Design Projects", description: "Parts, assemblies and technical drawings." },
  "Logistics & Supply Chain": { slug: "logistics", title: "Logistics & Supply Chain Projects", description: "Flows, networks and operations — my thematic area." },
  "Data Analysis": { slug: "data-analysis", title: "Data Analysis Projects", description: "Statistics and analysis that support decisions." },
  Academic: { slug: "academic", title: "Academic Projects", description: "Course projects and assignments." },
  Personal: { slug: "personal", title: "Personal Projects", description: "Things I built on my own time." },
};

/** Categories that currently have at least one project (empty ones are hidden automatically). */
export const activeCategories = () => projectCategories.filter((c) => projects.some((p) => p.category === c));
export const categoryBySlug = (slug: string) => projectCategories.find((c) => categoryInfo[c].slug === slug);
