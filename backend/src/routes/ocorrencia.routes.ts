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
router.get(
  "/",
  authMiddleware,
  ocorrenciaController.findAll
);
router.get(
  "/:id",
  authMiddleware,
  ocorrenciaController.findById
);
router.put(
  "/:id",
  authMiddleware,
  ocorrenciaController.updateStatus
);

export default router;