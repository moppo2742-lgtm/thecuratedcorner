import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ink: "#171713",
        linen: "#f5f2eb",
        sage: "#697365",
        clay: "#b77b61",
        gold: "#c7a46a"
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "sans-serif"],
        serif: ["var(--font-cormorant)", "serif"]
      },
      boxShadow: {
        soft: "0 24px 80px rgba(37, 34, 27, 0.10)",
        glow: "0 0 80px rgba(199, 164, 106, 0.22)"
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        float: "float 7s ease-in-out infinite",
        "float-slow": "float 10s ease-in-out infinite reverse",
        "gradient-shift": "gradientShift 10s ease infinite",
        shine: "shine 2.8s linear infinite"
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-14px) rotate(1deg)" }
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" }
        },
        shine: {
          from: { transform: "translateX(-120%) skewX(-18deg)" },
          to: { transform: "translateX(220%) skewX(-18deg)" }
        }
      }
    }
  },
  plugins: []
};

export default config;
