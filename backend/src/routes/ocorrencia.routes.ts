import { Router } from "express";
import { OcorrenciaController } from "../controllers/OcorrenciaController";
import { authMiddleware } from "../middlewares/auth.middleware";
import { roleMiddleware } from "../middlewares/role.middleware";
import { FotoOcorrenciaController } from "../controllers/FotoOcorrenciaController";
import { upload } from "../middlewares/upload.middleware";

const router = Router();

const fotoOcorrenciaController = new FotoOcorrenciaController();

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

router.post(
  "/:id/fotos",
  authMiddleware,
  roleMiddleware("MORADOR"),
  upload.array("fotos", 2),
  fotoOcorrenciaController.upload
);

export default router;