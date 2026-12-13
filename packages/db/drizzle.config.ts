import { existsSync } from "node:fs";
import { defineConfig } from "drizzle-kit";

// DATABASE_URL from the shell, else packages/db/.env.local, else the web app's .env.local.
for (const file of [".env.local", "../../apps/web/.env.local"]) {
  if (!process.env.DATABASE_URL && existsSync(file)) process.loadEnvFile(file);
}

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/schema/index.ts",
  out: "./drizzle",
  dbCredentials: { url: process.env.DATABASE_URL as string },
});
