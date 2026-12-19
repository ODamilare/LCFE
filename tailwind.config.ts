import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          50: "#f1f7f3", 100: "#deece4", 200: "#bcd8c9", 300: "#86b9a1", 400: "#4f9475",
          500: "#2d7558", 600: "#1f5a43", 700: "#174432", 800: "#0f3022", 900: "#0a2217", 950: "#06150e",
        },
        gold: { 300: "#e6cf94", 400: "#d4b66a", 500: "#c09a45", 600: "#9f7b2e" },
        paper: "#f7f6f1",
        ink: "#0d1a14",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "ui-serif", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        pulseDot: { "0%,100%": { opacity: "1" }, "50%": { opacity: ".35" } },
      },
      animation: { marquee: "marquee 70s linear infinite", pulseDot: "pulseDot 2.4s ease-in-out infinite" },
    },
  },
  plugins: [],
};
export default config;
