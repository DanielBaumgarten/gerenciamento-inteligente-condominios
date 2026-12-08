import { Request, Response } from "express";
import { AuthService } from "../services/AuthService";

export class AuthController {
  async register(req: Request, res: Response) {
    try {
      const authService = new AuthService();

      const resultado = await authService.register(req.body);

      return res.status(201).json(resultado);

    } catch (error) {
      return res.status(400).json({
        error: error instanceof Error ? error.message : "Erro interno"
      });
    }
  }

  async login(req: Request, res: Response) {
    try {
      const { email, senha } = req.body;

      const authService = new AuthService();

      const resultado = await authService.login(
        email,
        senha
      );

      return res.status(200).json(resultado);

    } catch (error) {
      return res.status(400).json({
        error:
          error instanceof Error
            ? error.message
            : "Erro interno",
      });
    }
}
}