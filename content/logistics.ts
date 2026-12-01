/**
 * BEHIND THE GRID — the logistics-of-performance section.
 * The calendar below is a representative 24-round season used to compute
 * real great-circle distances. Edit freely (add/remove rounds, change order,
 * change the factory location) — all distances and charts recompute at build.
 */

export type Round = {
  id: string;
  name: string;
  city: string;
  country: string;
  lat: number;
  lon: number;
  /** "Europe" rounds are typically served by road; "Flyaway" by air + sea freight. */
  region: "Europe" | "Flyaway";
};

export const teamBase = { name: "Team factory (example base)", city: "Oxfordshire, UK", lat: 51.9, lon: -1.2 };

export const season: Round[] = [
  { id: "aus", name: "Melbourne", city: "Melbourne", country: "Australia", lat: -37.85, lon: 144.97, region: "Flyaway" },
  { id: "chn", name: "Shanghai", city: "Shanghai", country: "China", lat: 31.34, lon: 121.22, region: "Flyaway" },
  { id: "jpn", name: "Suzuka", city: "Suzuka", country: "Japan", lat: 34.84, lon: 136.54, region: "Flyaway" },
  { id: "bhr", name: "Sakhir", city: "Sakhir", country: "Bahrain", lat: 26.03, lon: 50.51, region: "Flyaway" },
  { id: "sau", name: "Jeddah", city: "Jeddah", country: "Saudi Arabia", lat: 21.63, lon: 39.1, region: "Flyaway" },
  { id: "mia", name: "Miami", city: "Miami", country: "USA", lat: 25.96, lon: -80.24, region: "Flyaway" },
  { id: "can", name: "Montréal", city: "Montréal", country: "Canada", lat: 45.5, lon: -73.52, region: "Flyaway" },
  { id: "mco", name: "Monaco", city: "Monte Carlo", country: "Monaco", lat: 43.73, lon: 7.42, region: "Europe" },
  { id: "esp", name: "Barcelona", city: "Montmeló", country: "Spain", lat: 41.57, lon: 2.26, region: "Europe" },
  { id: "aut", name: "Spielberg", city: "Spielberg", country: "Austria", lat: 47.22, lon: 14.76, region: "Europe" },
  { id: "gbr", name: "Silverstone", city: "Silverstone", country: "United Kingdom", lat: 52.07, lon: -1.02, region: "Europe" },
  { id: "bel", name: "Spa", city: "Stavelot", country: "Belgium", lat: 50.44, lon: 5.97, region: "Europe" },
  { id: "hun", name: "Budapest", city: "Mogyoród", country: "Hungary", lat: 47.58, lon: 19.25, region: "Europe" },
  { id: "ned", name: "Zandvoort", city: "Zandvoort", country: "Netherlands", lat: 52.39, lon: 4.54, region: "Europe" },
  { id: "ita", name: "Monza", city: "Monza", country: "Italy", lat: 45.62, lon: 9.28, region: "Europe" },
  { id: "mad", name: "Madrid", city: "Madrid", country: "Spain", lat: 40.46, lon: -3.62, region: "Europe" },
  { id: "aze", name: "Baku", city: "Baku", country: "Azerbaijan", lat: 40.37, lon: 49.85, region: "Flyaway" },
  { id: "sgp", name: "Singapore", city: "Marina Bay", country: "Singapore", lat: 1.29, lon: 103.86, region: "Flyaway" },
  { id: "usa", name: "Austin", city: "Austin", country: "USA", lat: 30.13, lon: -97.64, region: "Flyaway" },
  { id: "mex", name: "Mexico City", city: "Mexico City", country: "Mexico", lat: 19.4, lon: -99.09, region: "Flyaway" },
  { id: "bra", name: "São Paulo", city: "Interlagos", country: "Brazil", lat: -23.7, lon: -46.7, region: "Flyaway" },
  { id: "lvg", name: "Las Vegas", city: "Las Vegas", country: "USA", lat: 36.11, lon: -115.17, region: "Flyaway" },
  { id: "qat", name: "Lusail", city: "Lusail", country: "Qatar", lat: 25.49, lon: 51.45, region: "Flyaway" },
  { id: "abu", name: "Yas Marina", city: "Abu Dhabi", country: "UAE", lat: 24.47, lon: 54.6, region: "Flyaway" },
];

/** A personal note shown at the top of the section — write it in your own voice. */
export const personalNote =
  "The fastest car in the world is worth nothing if it arrives late, incomplete or untested. Formula 1 is where I first saw engineering and logistics as one problem — and it is the kind of problem I want to work on.";

/** Eight lenses connecting F1 operations to supply-chain management. General, well-documented practice — no team-specific claims. */
export const pillars = [
  {
    id: "freight",
    code: "L1",
    title: "F1 Logistics",
    f1: "Freight is split by urgency: cars, spares and timing equipment move by air, while bulky, non-critical kit travels by sea in several duplicate sets that leapfrog each other around the calendar. European rounds are mostly served by road convoys.",
    scm: "Classic mode selection: trading lead time against cost and risk, and segmenting inventory so that only what is truly time-critical pays for speed.",
  },
  {
    id: "global",
    code: "L2",
    title: "Global Supply Chains",
    f1: "A single car integrates thousands of parts from in-house manufacturing and external suppliers, then crosses many borders a season — commonly under temporary-import documents such as ATA carnets.",
    scm: "Supplier networks, customs compliance and traceability: the paperwork has to move as reliably as the parts.",
  },
  {
    id: "ops",
    code: "L3",
    title: "Race Operations",
    f1: "Garages and hospitality are assembled from flat-packed freight in the days before a race and dismantled within hours of the chequered flag, to a rehearsed plan.",
    scm: "Standard work, kitting and changeover reduction (SMED): repeatability is what makes speed safe.",
  },
  {
    id: "inventory",
    code: "L4",
    title: "Inventory Management",
    f1: "Spares are sized by criticality and failure risk — a damaged front wing must be replaceable within a session — while every part is tracked by life and mileage.",
    scm: "Safety stock, service levels and ABC/criticality classification under tight space and weight limits.",
  },
  {
    id: "transport",
    code: "L5",
    title: "Transportation Planning",
    f1: "Calendar sequencing creates back-to-back and triple-header weekends; grouping races by region reduces distance, cost and emissions.",
    scm: "Routing, network design and consolidation — the leg chart above is exactly this problem.",
  },
  {
    id: "time",
    code: "L6",
    title: "Time-Critical Operations",
    f1: "A pit stop is a choreographed process measured in seconds, executed by a large crew with clearly defined roles and fail-safes.",
    scm: "Process design, takt time and error-proofing (poka-yoke) for operations where delay is not an option.",
  },
  {
    id: "data",
    code: "L7",
    title: "Data-Driven Decisions",
    f1: "Cars stream sensor telemetry to the pit wall and to remote operations rooms at the factory, where engineers support strategy calls in real time.",
    scm: "Control towers and end-to-end visibility: decisions improve when the right data reaches the right people quickly.",
  },
  {
    id: "efficiency",
    code: "L8",
    title: "Operational Efficiency",
    f1: "A budget cap and a sport-wide sustainability programme push teams to do more with less — in the factory and in freight.",
    scm: "Lean thinking, cost-to-serve and logistics decarbonisation as performance metrics, not afterthoughts.",
  },
];

/** Illustrative flyaway race week — generic sequence, not a specific team's schedule. */
export const raceWeek = [
  { t: "T-6 wks", label: "Sea freight lands", detail: "Duplicate kit of non-critical equipment arrives at the circuit region." },
  { t: "Mon", label: "Air freight & customs", detail: "Cars, spares and IT land; customs clearance under temporary-import documents." },
  { t: "Tue", label: "Garage build", detail: "Pit garage, IT network and hospitality assembled from flat-pack." },
  { t: "Wed", label: "Car build", detail: "Cars rebuilt to event specification; set-up checks." },
  { t: "Thu", label: "Scrutineering", detail: "Technical checks, media day, final logistics confirmations." },
  { t: "Fri", label: "Practice", detail: "Data collection; spares consumption monitored." },
  { t: "Sat", label: "Qualifying", detail: "Parc fermé conditions begin; freight manifests prepared." },
  { t: "Sun", label: "Race → Pack", detail: "Teardown starts after the flag; crates packed overnight." },
  { t: "Mon", label: "Freight departs", detail: "Air freight on the way to the next round." },
];
