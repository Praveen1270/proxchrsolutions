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
        brand: {
          primary: "#1B3A7A",
          cyan: "#00BFFF",
          accent: "#00A8E8",
          dark: "#0D1B3E",
          light: "#EEF7FF",
          grey: "#F4F4F4",
        },
        primary: {
          DEFAULT: "#1B3A7A",
          light: "#2A4A9E",
          dark: "#0D1B3E",
        },
        accent: {
          DEFAULT: "#00BFFF",
          light: "#33CCFF",
          dark: "#00A8E8",
        },
        surface: "#EEF7FF",
        muted: "#6B7280",
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        heading: ["Poppins", "sans-serif"],
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
