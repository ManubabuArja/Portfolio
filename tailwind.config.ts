import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: "#0A0E17",
          surface: "#10141F",
          raised: "#161B29",
        },
        ink: {
          DEFAULT: "#E8EAF0",
          muted: "#8B92A8",
          faint: "#5A6178",
        },
        accent: {
          violet: "#7C5CFF",
          cyan: "#22D3EE",
          green: "#34D399",
          amber: "#F0B429",
        },
        line: "rgba(232, 234, 240, 0.08)",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      backgroundImage: {
        "grad-primary": "linear-gradient(135deg, #7C5CFF 0%, #22D3EE 100%)",
        "grad-radial-violet":
          "radial-gradient(circle at top left, rgba(124,92,255,0.18), transparent 60%)",
        "grad-radial-cyan":
          "radial-gradient(circle at bottom right, rgba(34,211,238,0.14), transparent 55%)",
        "grid-pattern":
          "linear-gradient(rgba(232,234,240,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(232,234,240,0.04) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
      animation: {
        blink: "blink 1s step-end infinite",
        "fade-up": "fadeUp 0.6s ease-out forwards",
        float: "float 6s ease-in-out infinite",
        marquee: "marquee 30s linear infinite",
      },
      keyframes: {
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
