import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "var(--bg)",
          subtle: "var(--bg-subtle)",
        },
        surface: "var(--surface)",
        border: {
          DEFAULT: "var(--border)",
          strong: "var(--border-strong)",
        },
        text: {
          DEFAULT: "var(--text)",
          body: "var(--text-body)",
          muted: "var(--text-muted)",
          faint: "var(--text-faint)",
        },
        brand: {
          DEFAULT: "var(--brand)",
          hover: "var(--brand-hover)",
          soft: "var(--brand-soft)",
          ink: "var(--brand-ink)",
        },
        critical: {
          DEFAULT: "var(--critical)",
          bg: "var(--critical-bg)",
          bd: "var(--critical-bd)",
        },
        high: {
          DEFAULT: "var(--high)",
          bg: "var(--high-bg)",
          bd: "var(--high-bd)",
        },
        medium: {
          DEFAULT: "var(--medium)",
          bg: "var(--medium-bg)",
          bd: "var(--medium-bd)",
        },
        low: {
          DEFAULT: "var(--low)",
          bg: "var(--low-bg)",
          bd: "var(--low-bd)",
        },
        info: {
          DEFAULT: "var(--info)",
          bg: "var(--info-bg)",
          bd: "var(--info-bd)",
        },
        v: {
          confirmed: "var(--v-confirmed)",
          "confirmed-bg": "var(--v-confirmed-bg)",
          "confirmed-bd": "var(--v-confirmed-bd)",
          partial: "var(--v-partial)",
          "partial-bg": "var(--v-partial-bg)",
          "partial-bd": "var(--v-partial-bd)",
          claimed: "var(--v-claimed)",
          "claimed-bg": "var(--v-claimed-bg)",
          "claimed-bd": "var(--v-claimed-bd)",
          contested: "var(--v-contested)",
          "contested-bg": "var(--v-contested-bg)",
          "contested-bd": "var(--v-contested-bd)",
          refuted: "var(--v-refuted)",
          "refuted-bg": "var(--v-refuted-bg)",
          "refuted-bd": "var(--v-refuted-bd)",
        },
        live: "var(--live)",
      },
      fontFamily: {
        ui: "var(--font-ui)",
        display: "var(--font-display)",
        mono: "var(--font-mono)",
      },
    },
  },
  plugins: [],
};

export default config;
