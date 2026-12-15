import { defineConfig } from "drizzle-kit";

// DATABASE_URL comes from Infisical (`bun run db:migrate` wraps `infisical run`).
export default defineConfig({
  dialect: "postgresql",
  schema: "./src/schema/index.ts",
  out: "./drizzle",
  dbCredentials: { url: process.env.DATABASE_URL as string },
});
