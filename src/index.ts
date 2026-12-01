import { Elysia } from "elysia";
import { healthRoutes } from "./routes/health";

const port = Number(process.env.PORT ?? 3000);

export const app = new Elysia()
  .get("/", () => ({
    name: "belajar_vibe_coding",
    status: "running",
    runtime: "bun",
  }))
  .use(healthRoutes);

if (import.meta.main) {
  app.listen(port);
  console.log(
    `Elysia server is running at http://${app.server?.hostname}:${app.server?.port}`,
  );
}
