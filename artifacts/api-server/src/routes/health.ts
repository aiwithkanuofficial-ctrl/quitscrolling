import { pool } from "@workspace/db";
import { Router, type IRouter } from "express";

const router: IRouter = Router();

router.get("/healthz", async (_req, res) => {
  const checks = {
    status: "ok" as "ok" | "degraded",
    db: false,
    timestamp: new Date().toISOString(),
  };

  try {
    await pool.query("SELECT 1");
    checks.db = true;
  } catch {
    checks.status = "degraded";
  }

  res.status(checks.db ? 200 : 503).json(checks);
});

export default router;
