import { Router } from "express";
import { DashboardController } from "../controllers/DashboardController";
import { authMiddleware } from "../middlewares/auth.middleware";
import { roleMiddleware } from "../middlewares/role.middleware";

const router = Router();

const dashboardController =
  new DashboardController();

router.get(
  "/",
  authMiddleware,
  roleMiddleware("SINDICO"),
  dashboardController.index
);

export default router;