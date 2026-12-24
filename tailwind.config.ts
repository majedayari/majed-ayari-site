import type { Config } from "tailwindcss";

// Les couleurs, polices et rayons viennent des tokens (app/tokens.css). Système à angles vifs : aucun rayon, aucune ombre floue.
const c = (v: string) => `rgb(var(--ch-${v}) / <alpha-value>)`;

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    borderRadius: { none: "0", sm: "0", DEFAULT: "0", md: "0", lg: "0", xl: "0", "2xl": "0", "3xl": "0", full: "9999px" },
    boxShadow: { none: "none", sm: "none", DEFAULT: "none", md: "none", lg: "none", xl: "none", "2xl": "none", inner: "none" },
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
        script: ["var(--font-script)"],
      },
      maxWidth: { content: "var(--container)" },
    },
  },
  // Le conteneur est défini dans app/base.css (.container, 1400 px) : celui de Tailwind le remplacerait par ses paliers.
  corePlugins: { container: false },
  plugins: [],
};

export default config;
