import { Router } from "express";
import { ComunicadoController } from "../controllers/ComunicadoController";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

const comunicadoController = new ComunicadoController();

router.post(
  "/",
  authMiddleware,
  comunicadoController.create
);
router.get(
  "/",
  authMiddleware,
  comunicadoController.findAll
);
router.get(
  "/:id",
  authMiddleware,
  comunicadoController.findById
);

export default router;