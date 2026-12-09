import { Router } from "express";
import { DashboardController } from "../controllers/DashboardController";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

const dashboardController =
  new DashboardController();

router.get(
  "/",
  authMiddleware,
  dashboardController.index
);

export default router;