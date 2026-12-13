import { Pool } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-serverless";
import { relations } from "./relations";

export { relations } from "./relations";
export * as schema from "./schema";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is not set (apps/web/.env.local or the deploy's env).");
}

/** Neon Postgres (Singapore). Pooled WebSocket connection; supports transactions. */
export const db = drizzle({ client: new Pool({ connectionString }), relations });
export type Db = typeof db;
