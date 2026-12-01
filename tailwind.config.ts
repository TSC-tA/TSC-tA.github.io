import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        carbon: { 950: "#08090b", 900: "#0d0f12", 850: "#121418", 800: "#171a1f", 700: "#22262d", 600: "#2e333b" },
        racing: { DEFAULT: "#e10600", 600: "#c40500", 400: "#ff3b30" },
        paper: { DEFAULT: "#f2f1ec", 200: "#e4e2db", 300: "#cfccc3" },
        silver: { DEFAULT: "#a7adb5", 300: "#c9ced4", 600: "#6b727c" },
        navy: { 950: "#060b16", 900: "#0a1224", 800: "#101b33" },
        signal: { green: "#22c55e", amber: "#f5b301", purple: "#a855f7" },
      },
      fontFamily: {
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
