import { int, mysqlTable, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Contoh schema tabel awal untuk memverifikasi konfigurasi Drizzle + MySQL.
 * Ubah atau perluas sesuai kebutuhan modul aplikasi.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
