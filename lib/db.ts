import { attachDatabasePool } from "@vercel/functions";
import { Pool } from "pg";

import { progressStore } from "./store";

let store: ReturnType<typeof progressStore> | undefined;

/** The students' progress in Neon, or null when no database is connected. */
export function database() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) return null;
  if (!store) {
    const pool = new Pool({ connectionString, max: 5, idleTimeoutMillis: 5_000, connectionTimeoutMillis: 8_000 });
    // A connection that drops while idle is replaced on the next query.
    pool.on("error", (error) => console.error("A database connection closed.", error.message));
    attachDatabasePool(pool);
    store = progressStore((sql, values) => pool.query(sql, values));
  }
  return store;
}
