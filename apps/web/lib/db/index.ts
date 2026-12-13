import { Pool } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-serverless";
import * as schema from "./schema";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is not set. Add it to apps/web/.env.local.");
}

/** Neon Postgres (Singapore). Pooled connection; supports transactions. */
export const db = drizzle({ client: new Pool({ connectionString }), schema });
