import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#18251f",
        muted: "#7d8982",
        canvas: "#f5f7f4",
        forest: "#176b50",
        lime: "#d9f37b",
        line: "#e8ece8",
      },
      boxShadow: {
        card: "0 14px 40px rgba(27, 53, 40, 0.055)",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
