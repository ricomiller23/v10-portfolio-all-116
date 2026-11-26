import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        rust: {
          DEFAULT: "#C1502E", // KustomXworks Primary Red
          hover: "#A8431F",   // Hover Red
          dark: "#8B3518",
        },
        cream: "#F7F1E8",     // Clean off-white background
        tan: "#D8C4A8",       // Neutral grey borders/accents
        espresso: {
          DEFAULT: "#2A211A", // Dark charcoal black
          text: "#F7F1E8",    // Off-white text
        },
        emergency: {
          from: "#C1502E",
          to: "#2A211A",
        },
      },
      fontFamily: {
        heading: ["var(--font-montserrat)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        "emergency-gradient":
          "linear-gradient(to right, #C1502E, #2A211A)",
      },
      boxShadow: {
        warm: "0 4px 24px rgba(0, 0, 0, 0.05)",
        "warm-lg": "0 8px 40px rgba(0, 0, 0, 0.1)",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },
    },
  },
  plugins: [],
};
export default config;
