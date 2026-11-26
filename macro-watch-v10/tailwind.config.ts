import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#FFFFFF",
          subtle: "#F6F8FB",
        },
        surface: "#FFFFFF",
        border: {
          DEFAULT: "#E4E9F0",
          strong: "#CBD5E1",
        },
        text: {
          DEFAULT: "#0B1220",
          body: "#24303F",
          muted: "#5B6779",
          faint: "#8494A8",
        },
        brand: {
          DEFAULT: "#0E63C4",
          hover: "#0A4E9E",
          soft: "#EBF3FD",
          ink: "#0A3F73",
        },
        pos: {
          DEFAULT: "#067647",
          bg: "#F0FDF4",
          bd: "#BBF0CC",
        },
        neg: {
          DEFAULT: "#B42318",
          bg: "#FEF2F2",
          bd: "#FBD5D5",
        },
        warn: {
          DEFAULT: "#8A6100",
          bg: "#FFFBEB",
          bd: "#FCE8A5",
        },
        crit: {
          DEFAULT: "#C81E1E",
          bg: "#FEF2F2",
          bd: "#FBD5D5",
        },
        live: "#0BA360",
      },
      fontFamily: {
        ui: ["Inter", "system-ui", "sans-serif"],
        display: ["Manrope", "Inter", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      boxShadow: {
        xs: "0 1px 2px rgba(16,24,40,.04)",
        sm: "0 1px 3px rgba(16,24,40,.06)",
      },
    },
  },
  plugins: [],
};

export default config;
