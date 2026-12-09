import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import { OcorrenciaController } from "../controllers/OcorrenciaController";

const router = Router();

const ocorrenciaController = new OcorrenciaController();

router.post(
  "/",
  authMiddleware,
  ocorrenciaController.create
);

export default router;