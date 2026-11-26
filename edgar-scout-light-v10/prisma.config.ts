import { defineConfig } from "prisma/config";

// On Vercel, DATABASE_URL is injected as a native env var.
// Locally, dotenv loads from .env.local / .env.
try {
  const { config } = require("dotenv");
  config({ path: ".env.local" });
  config({ path: ".env" });
} catch {}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: process.env["DATABASE_URL"]!,
  },
});
