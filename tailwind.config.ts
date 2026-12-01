import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Warm light theme. Names kept from the original design system:
        // "carbon" = backgrounds (sand → cream), "paper" = primary text, "silver" = secondary text.
        carbon: { 950: "#efe6d8", 900: "#f8f3ea", 850: "#fdfaf4", 800: "#f1e9dc", 700: "#e3d7c5", 600: "#d2c3ad" },
        ink: { DEFAULT: "#2b211c" },
        racing: { DEFAULT: "#d4210f", 600: "#b31b0b", 400: "#e8432f" },
        paper: { DEFAULT: "#2b211c", 200: "#3d312a", 300: "#4f423a" },
        silver: { DEFAULT: "#7c6c5f", 300: "#54473e", 600: "#a69585" },
        signal: { green: "#1f8a4c", amber: "#b26a00", purple: "#8e44ad" },
      },
      fontFamily: {
        badge: ["var(--font-badge)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: { telemetry: "0.18em" },
      keyframes: {
        scan: { "0%": { transform: "translateX(-100%)" }, "100%": { transform: "translateX(100%)" } },
        blink: { "0%,100%": { opacity: "1" }, "50%": { opacity: "0.25" } },
        dash: { to: { strokeDashoffset: "0" } },
      },
      animation: {
        scan: "scan 2.4s cubic-bezier(.6,0,.4,1) infinite",
        blink: "blink 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
