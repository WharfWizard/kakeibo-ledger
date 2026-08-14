import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#FBF8F2",
        "paper-shadow": "#F1EAD9",
        ink: "#23262B",
        "ink-soft": "#5B5850",
        rule: "#DCD3C1",
        accent: "#2F4A3D",
        needs: "#435A66",
        wants: "#B3803F",
        culture: "#6B5B95",
        unexpected: "#A14D4D",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      borderRadius: {
        ledger: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
