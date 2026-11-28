import type { Config } from "tailwindcss";

// Les couleurs, polices et rayons viennent des tokens Hallmark (app/tokens.css).
const c = (v: string) => `oklch(var(--ch-${v}) / <alpha-value>)`;

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    borderRadius: {
      none: "0",
      sm: "6px",
      DEFAULT: "6px",
      md: "12px",
      lg: "16px",
      xl: "16px",
      "2xl": "16px",
      "3xl": "16px",
      full: "9999px",
    },
    extend: {
      colors: {
        ink: { DEFAULT: c("ink"), 800: c("ink"), 700: c("ink"), 600: c("ink") },
        navy: c("navy"),
        accent: { DEFAULT: c("accent"), light: c("accent-2"), bright: c("accent"), glow: c("accent") },
        cream: c("paper-2"),
        white: c("sheet"),
        muted: c("muted"),
      },
      fontFamily: {
        sans: ["var(--font-body)"],
        display: ["var(--font-display)"],
        mono: ["var(--font-outlier)"],
      },
      maxWidth: { content: "var(--container)" },
    },
  },
  plugins: [],
};

export default config;
