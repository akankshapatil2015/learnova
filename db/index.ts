import "server-only";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { env } from "@/lib/env";
import * as authSchema from "./auth-schema";
import * as appSchema from "./schema";

const schema = { ...appSchema, ...authSchema };

function createDb(url: string) {
  // Neon's HTTP driver: one stateless request per query, suited to serverless functions.
  return drizzle({ client: neon(url), schema });
}

let db: ReturnType<typeof createDb> | undefined;

/** The database client, or null when DATABASE_URL is not configured (local dev without an account). */
export function getDb() {
  if (!env.DATABASE_URL) return null;
  db ??= createDb(env.DATABASE_URL);
  return db;
}
