import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        moss: {
          50: "#e4efe6",
          100: "#bcd6c2",
          200: "#8dbb98",
          300: "#5a9568",
          400: "#367346",
          500: "#215a33",
          600: "#164426",
          700: "#10371f",
          800: "#0b2a17",
          900: "#072011",
          950: "#04170b",
        },
        // Accent for the italic words in headings ("Portfolio", "one craft", ...).
        forest: "#2f6e40",
        ink: {
          DEFAULT: "#e4efe6",
          muted: "#9dbaa4",
          faint: "#367346",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "ui-serif", "Georgia", "serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      animation: {
        "fade-in": "fadeIn 1.4s ease-out forwards",
        "fade-in-slow": "fadeIn 2.4s ease-out forwards",
        "rise": "rise 1.2s cubic-bezier(.2,.7,.2,1) forwards",
        "drift": "drift 24s linear infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        drift: {
          "0%": { transform: "translateY(-10%)" },
          "100%": { transform: "translateY(10%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
