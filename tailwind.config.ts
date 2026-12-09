import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#F2E9DA",
        crimson: {
        DEFAULT: "#7B0205",
        light:   "#A30B10",
        dark:    "#4F0103",
  },
  bone:  "#1A1410",
  slate: "#5E5348",
  ash:   "#F8EFDF",
  smoke: "rgba(26, 20, 16, 0.1)",
      },
      fontFamily: {
        beli: ["var(--font-headline-stack)"],
        grandeur: ["var(--font-body-stack)"],
        stitch: ["var(--font-body-stack)"],
        headline: ["var(--font-headline-stack)"],
        body: ["var(--font-body-stack)"],
        label: ["var(--font-label-stack)"],
      },
      letterSpacing: {
        luxury: "0.25em",
        wide: "0.15em",
        tight: "-0.02em",
      },
      animation: {
        "fade-up": "fadeUp 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-in": "fadeIn 1.5s ease forwards",
        "line-expand": "lineExpand 1.2s ease forwards",
        float: "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        lineExpand: {
          "0%": { width: "0%" },
          "100%": { width: "100%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-vignette":
          "radial-gradient(ellipse at center, transparent 0%, rgba(242,233,218,0.82) 100%)",
      },
      transitionTimingFunction: {
        luxury: "cubic-bezier(0.16, 1, 0.3, 1)",
        smooth: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
