import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          night: "#0A192F",
          electric: "#1E90FF",
          soft: "#AAB9D6"
        },
        holo: {
          cyan: "#22D3EE",
          fuchsia: "#E879F9",
          violet: "#7C3AED",
          lime: "#84CC16",
          ember: "#FB7185"
        }
      },
      fontFamily: {
        sans: ["Poppins", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 60px rgba(30, 144, 255, 0.35)",
        holo: "0 0 80px rgba(34, 211, 238, 0.25), 0 0 120px rgba(232, 121, 249, 0.12)"
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(30, 144, 255, 0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(30, 144, 255, 0.12) 1px, transparent 1px)",
        holo:
          "conic-gradient(from 180deg at 50% 50%, rgba(34,211,238,0.55), rgba(232,121,249,0.45), rgba(124,58,237,0.45), rgba(132,204,22,0.35), rgba(34,211,238,0.55))"
      },
      keyframes: {
        "holo-shift": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" }
        },
        "grid-pan": {
          "0%": { transform: "translate3d(0,0,0)" },
          "100%": { transform: "translate3d(-36px,-36px,0)" }
        },
        float: {
          "0%, 100%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(0,-10px,0)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" }
        },
        "pulse-glow": {
          "0%, 100%": { filter: "drop-shadow(0 0 0 rgba(34,211,238,0))" },
          "50%": { filter: "drop-shadow(0 0 18px rgba(34,211,238,0.35))" }
        }
      },
      animation: {
        "holo-shift": "holo-shift 14s ease-in-out infinite",
        "grid-pan": "grid-pan 8s linear infinite",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 1.6s linear infinite",
        "pulse-glow": "pulse-glow 2.8s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
