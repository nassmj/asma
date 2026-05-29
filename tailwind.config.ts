import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Hand-drawn doodle palette: cream paper, deep-purple ink, lavender + warm accent
        paper: "#F7F0E1", // warm cream
        "paper-deep": "#EFE5D0", // deeper cream / kraft
        "paper-card": "#FBF6EA", // card fill (slightly lighter than bg)
        ink: "#3A2A63", // deep purple ink (doodles + text)
        "ink-deep": "#281C46", // darkest ink
        "ink-soft": "#6B5E8C", // muted purple for body text
        lavender: "#C7B4EA",
        "light-purple": "#B49BE0",
        "deep-purple": "#5B3E8E",
        accent: "#E8743B", // warm coral/orange
        "accent-deep": "#C95C2A",
        "accent-soft": "#F4A472",
      },
      fontFamily: {
        // brushy hand-drawn display, casual script, friendly rounded body
        display: ["var(--font-display)", "Comic Sans MS", "cursive"],
        script: ["var(--font-script)", "cursive"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-16px) rotate(3deg)" },
        },
        "float-tilt": {
          "0%, 100%": { transform: "translateY(0px) rotate(-4deg)" },
          "50%": { transform: "translateY(-14px) rotate(4deg)" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        "soft-pulse": {
          "0%, 100%": { opacity: "0.55", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.08)" },
        },
        "dash-draw": {
          to: { strokeDashoffset: "0" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float-slow 9s ease-in-out infinite",
        "float-tilt": "float-tilt 7s ease-in-out infinite",
        wiggle: "wiggle 4s ease-in-out infinite",
        "soft-pulse": "soft-pulse 2.4s ease-in-out infinite",
        marquee: "marquee 26s linear infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
