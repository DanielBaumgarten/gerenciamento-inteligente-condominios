import { Request, Response } from "express";
import { AuthService } from "../services/AuthService";

export class AuthController {

  // CADASTRO DE MORADORES
  async register(req: Request, res: Response): Promise<void> {
    try {
      const { nome, email, senha, apartamento } = req.body ?? {};

      if (
        typeof nome !== "string" ||
        typeof email !== "string" ||
        typeof senha !== "string" ||
        typeof apartamento !== "string" ||
        !nome.trim() ||
        !email.trim() ||
        !senha ||
        !apartamento.trim()
      ) {
        res.status(400).json({
          error: "Preencha todos os campos obrigatórios.",
        });
        return;
      }

      const authService = new AuthService();

      const resultado = await authService.register({
        nome,
        email,
        senha,
        apartamento,
      });

      res.status(201).json(resultado);

    } catch (error) {
      if (
        error instanceof Error &&
        error.message === "Email já cadastrado"
      ) {
        res.status(409).json({
          error: "E-mail já cadastrado.",
        });
        return;
      }

      console.error("Erro interno no cadastro:", error);

      res.status(500).json({
        error: "Erro interno do servidor.",
      });
    }
  }

  // LOGIN DE MORADOR E SÍNDICO
  async login(req: Request, res: Response): Promise<void> {
    try {
      const { email, senha } = req.body ?? {};

      if (
        typeof email !== "string" ||
        typeof senha !== "string" ||
        !email.trim() ||
        !senha
      ) {
        res.status(400).json({
          error: "Informe o e-mail e a senha.",
        });
        return;
      }

      const authService = new AuthService();

      const resultado = await authService.login(
        email.trim(),
        senha
      );

      res.status(200).json(resultado);

    } catch (error) {
      if (
        error instanceof Error &&
        error.message === "Email ou senha inválidos"
      ) {
        res.status(401).json({
          error: "E-mail ou senha inválidos.",
        });
        return;
      }

      console.error("Erro interno no login:", error);

      res.status(500).json({
        error: "Erro interno do servidor.",
      });
    }
  }
}
