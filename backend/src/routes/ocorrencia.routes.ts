import { Router } from "express";
import { OcorrenciaController } from "../controllers/OcorrenciaController";
import { authMiddleware } from "../middlewares/auth.middleware";
import { roleMiddleware } from "../middlewares/role.middleware";

const router = Router();

const ocorrenciaController = new OcorrenciaController();

router.post(
  "/",
  authMiddleware,
  roleMiddleware("MORADOR"),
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
  roleMiddleware("SINDICO"),
  ocorrenciaController.updateStatus
);

export default router;