import { Router } from "express";
import { MoradorController } from "../controllers/MoradorController";
import { authMiddleware } from "../middlewares/auth.middleware";
import { roleMiddleware } from "../middlewares/role.middleware";

const router = Router();

const moradorController = new MoradorController();

// TODAS AS ROTAS EXIGEM AUTENTICAÇÃO
router.use(authMiddleware);

// ALTERAR A PRÓPRIA SENHA - SOMENTE MORADOR
router.put(
  "/minha-senha",
  roleMiddleware("MORADOR"),
  moradorController.alterarMinhaSenha
);

// ROTAS ADMINISTRATIVAS - SOMENTE SÍNDICO
router.use(roleMiddleware("SINDICO"));
router.post("/", moradorController.create);
router.get("/", moradorController.findAll);
router.get("/:id", moradorController.findById);
router.put("/:id", moradorController.update);
router.delete("/:id", moradorController.delete);

export default router;