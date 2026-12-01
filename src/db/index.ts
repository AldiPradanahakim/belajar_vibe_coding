import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "./schema";

const DEFAULT_DATABASE_URL =
  "mysql://root:password@localhost:3306/belajar_vibe_coding";

export const isDatabaseConfigured = Boolean(process.env.DATABASE_URL);

export const pool = mysql.createPool(
  process.env.DATABASE_URL ?? DEFAULT_DATABASE_URL,
);

export const db = drizzle(pool, { schema, mode: "default" });

/**
 * Memeriksa apakah koneksi ke MySQL dapat digunakan.
 */
export async function checkDatabaseConnection(): Promise<{
  ok: boolean;
  message: string;
}> {
  if (!isDatabaseConfigured) {
    return {
      ok: false,
      message: "DATABASE_URL is not set",
    };
  }

  try {
    await pool.query("SELECT 1");
    return {
      ok: true,
      message: "connected",
    };
  } catch (error) {
    return {
      ok: false,
      message:
        error instanceof Error ? error.message : "unknown database error",
    };
  }
}
