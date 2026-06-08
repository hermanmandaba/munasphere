import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#08080F",
          2: "#0D0D1A",
          3: "#131320",
          4: "#1A1A2E",
        },
        violet: {
          DEFAULT: "#EA580C",
          bright: "#F97316",
          soft: "#FDBA74",
          glow: "rgba(234,88,12,0.20)",
          subtle: "rgba(234,88,12,0.10)",
        },
        accent: {
          cyan: "#06C6E8",
          rose: "#F43F5E",
          gold: "#F59E0B",
        },
        snow: {
          DEFAULT: "#F2F0FA",
          2: "#D6D2EC",
          muted: "#9A97BA",
        },
      },
      fontFamily: {
        display: ["var(--font-clash)", "Georgia", "serif"],
        body: ["var(--font-satoshi)", "system-ui", "sans-serif"],
        mono: ["var(--font-fira)", "monospace"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "noise": "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
        slideLeft: {
          "0%": { transform: "translateX(60px)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        rotateSlow: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        fadeUp: "fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) forwards",
        fadeIn: "fadeIn 1s ease forwards",
        glowPulse: "glowPulse 3s ease-in-out infinite",
        slideLeft: "slideLeft 0.8s cubic-bezier(0.16,1,0.3,1) forwards",
        rotateSlow: "rotateSlow 20s linear infinite",
        blink: "blink 1s step-end infinite",
      },
    },
  },
  plugins: [],
};

export default config;
