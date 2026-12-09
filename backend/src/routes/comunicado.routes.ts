import { Router } from "express";
import { ComunicadoController } from "../controllers/ComunicadoController";
import { authMiddleware } from "../middlewares/auth.middleware";
import { roleMiddleware } from "../middlewares/role.middleware";

const router = Router();

const comunicadoController = new ComunicadoController();

// Criar comunicado - somente síndico
router.post(
  "/",
  authMiddleware,
  roleMiddleware("SINDICO"),
  comunicadoController.create
);

// Listar comunicados - ambos os perfis
router.get(
  "/",
  authMiddleware,
  comunicadoController.findAll
);

// Buscar comunicado por ID - ambos os perfis
router.get(
  "/:id",
  authMiddleware,
  comunicadoController.findById
);

// Atualizar comunicado - somente síndico
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("SINDICO"),
  comunicadoController.update
);

// Excluir comunicado - somente síndico
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("SINDICO"),
  comunicadoController.delete
);

export default router;
