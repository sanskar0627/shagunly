import "server-only";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const globalForDb = globalThis as unknown as { sql?: ReturnType<typeof postgres> };

const client =
  globalForDb.sql ??
  postgres(process.env.DATABASE_URL ?? "postgres://shagunly:shagunly@localhost:5433/shagunly", {
    max: 5,
    prepare: false,
  });

if (process.env.NODE_ENV !== "production") globalForDb.sql = client;

export const db = drizzle(client, { schema });
export { schema };
