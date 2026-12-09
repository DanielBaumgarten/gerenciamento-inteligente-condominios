import { Router } from "express";
import { AuthController } from "../controllers/AuthController";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

const authController = new AuthController();

router.post(
  "/register",
  authController.register
);

router.post(
  "/login",
  authController.login
);

router.get(
  "/me",
  authMiddleware,
  (req, res) => {
    return res.json({
      userId: req.userId,
    });
  }
);




export default router;