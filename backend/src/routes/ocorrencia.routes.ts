import { Router } from "express";
import { OcorrenciaController } from "../controllers/OcorrenciaController";
import { authMiddleware } from "../middlewares/auth.middleware";
import { roleMiddleware } from "../middlewares/role.middleware";

const router = Router();

const ocorrenciaController = new OcorrenciaController();

// Criar ocorrência - somente morador
router.post(
  "/",
  authMiddleware,
  roleMiddleware("MORADOR"),
  ocorrenciaController.create
);

// Listar ocorrências
router.get(
  "/",
  authMiddleware,
  ocorrenciaController.findAll
);

// Buscar ocorrência por ID
router.get(
  "/:id",
  authMiddleware,
  ocorrenciaController.findById
);

// Atualizar status - somente síndico
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("SINDICO"),
  ocorrenciaController.updateStatus
);

export default router;