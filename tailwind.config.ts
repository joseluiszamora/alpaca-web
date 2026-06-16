import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#F7F2EA",
        sand: "#D8C3A5",
        alpaca: "#B89F82",
        clay: "#A65F3C",
        brown: "#3A2A22",
        charcoal: "#2B2926",
        soft: "#E5E0D8",
        cream: "#FFF9F0"
      },
      fontFamily: {
        serif: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["Inter", "Manrope", "Helvetica Neue", "Arial", "sans-serif"]
      },
      boxShadow: {
        soft: "0 18px 50px rgba(58, 42, 34, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
