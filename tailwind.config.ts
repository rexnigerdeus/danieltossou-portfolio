import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Portfolio visual system — see portfolio-structure-daniel-tossou.md
        bg: {
          primary: "#0B0F19",
          secondary: "#121826",
        },
        accent: {
          blue: "#3B6EF5",
          amber: "#E8B65A",
        },
        text: {
          primary: "#F4F6FB",
          secondary: "#9AA4B8",
        },
        border: "#1F2937",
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