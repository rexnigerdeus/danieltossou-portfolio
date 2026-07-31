import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warm dark palette — adapted from The Everyday Co. (dailyco.influencemood.com)
        // Reference is light; we invert to dark while keeping the same hues:
        //   light bg #FAFAF7  ->  dark bg #171411 (the reference's "dark" band)
        //   dark   #171411   ->  cream text #F4F2EC
        //   yellow #FDF150   ->  PRIMARY accent (CTAs, highlights, metrics)
        bg: {
          primary: "#171411", // warm near-black — main background (= ref --dark)
          secondary: "#26211C", // lifted surface — cards, sections (= ref --dark2)
          elevated: "#2E2823", // hover / highest surface
        },
        accent: {
          yellow: "#FDF150", // PRIMARY accent — CTAs, highlights, metrics (= ref --yellow)
          "yellow-soft": "#FFF6A6", // hover state for yellow (= ref --yellow-soft)
          amber: "#E8B65A", // secondary rare touch
          blue: "#3B6EF5", // kept for links only, used sparingly
          // Reference product accents — available for case-study tags etc.
          rondo: "#B8703A",
          kassa: "#4E8462",
          kredi: "#6E5F94",
          vitae: "#3F6E91",
        },
        text: {
          primary: "#F4F2EC", // warm cream — never pure white (= ref --bg inverted)
          secondary: "rgba(244, 242, 236, 0.62)", // muted (= ref --muted-dark)
          tertiary: "rgba(244, 242, 236, 0.40)", // dimmer (= ref --muted2-dark)
        },
        border: "rgba(244, 242, 236, 0.08)", // subtle warm border (= ref --border inverted)
        borderStrong: "rgba(244, 242, 236, 0.16)",
        success: "#4ADE80",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
      },
      keyframes: {
        "fade-in": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.5s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;