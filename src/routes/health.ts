import { Elysia } from "elysia";
import { checkDatabaseConnection } from "../db";

export const healthRoutes = new Elysia({ prefix: "/health" }).get(
  "/",
  async ({ set }) => {
    const dbStatus = await checkDatabaseConnection();

    if (!dbStatus.ok) {
      set.status = 503;
      return {
        status: "degraded",
        database: dbStatus.message,
        timestamp: new Date().toISOString(),
      };
    }

    return {
      status: "ok",
      database: dbStatus.message,
      timestamp: new Date().toISOString(),
    };
  },
);
