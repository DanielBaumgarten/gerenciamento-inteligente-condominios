import { Router } from "express";
import { AuthController } from "../controllers/AuthController";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

const authController = new AuthController();

router.post(
  "/login",
  authController.login
);

router.get(
  "/me",
  authMiddleware,
  (req, res) => {
    res.status(200).json({
      userId: req.userId,
      perfil: req.userPerfil,
    });
  }
);




export default router;