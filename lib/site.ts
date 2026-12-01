export const sections = [
  { id: "grid", code: "00", label: "Starting Grid", short: "Home" },
  { id: "driver", code: "01", label: "Driver Profile", short: "About" },
  { id: "garage", code: "02", label: "Engineering Garage", short: "Projects" },
  { id: "history", code: "03", label: "Race History", short: "Experience" },
  { id: "telemetry", code: "04", label: "Technical Telemetry", short: "Skills" },
  { id: "record", code: "05", label: "Career Record", short: "Education" },
  { id: "behind-the-grid", code: "06", label: "Behind the Grid", short: "Logistics" },
  { id: "radio", code: "07", label: "Team Radio", short: "Contact" },
] as const;

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");
