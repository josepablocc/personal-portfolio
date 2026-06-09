import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // backgrounds — intense green over near-black
        "bg-base": "#04160A",
        panel: "#0A2712",
        "panel-2": "#0F3318",
        border: "#1B4527",
        // warm accents (kept as the pop)
        terra: "#D2643E",
        coral: "#E0613F",
        amber: "#E8AE5A",
        sage: "#8FA06B",
        emerald: "#4CB587",
        mint: "#82D9AD",
        // text
        cream: "#F3E9DB",
        muted: "#A8B0A2",
      },
      fontFamily: {
        // Whole site is Geist Mono (diegovelasquez.dev-style fully-mono look).
        sans: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
        // Geist Sans kept available if a non-mono fallback is ever wanted.
        sansAlt: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "14px",
        chip: "16px",
        logo: "28px",
      },
      boxShadow: {
        card: "0 6px 22px rgba(0, 0, 0, 0.42)",
        "glow-amber": "0 0 24px rgba(232, 174, 90, 0.42)",
        "glow-strong": "0 0 40px rgba(210, 100, 62, 0.35)",
        "glow-green": "0 0 24px rgba(76, 181, 135, 0.34)",
      },
      keyframes: {
        "glow-drift": {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(2%, -2%, 0) scale(1.08)" },
        },
      },
      animation: {
        "glow-drift": "glow-drift 18s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
