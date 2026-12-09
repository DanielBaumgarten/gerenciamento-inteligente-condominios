import { Request, Response, NextFunction } from "express";

type Perfil = "MORADOR" | "SINDICO";

export function roleMiddleware(...perfisPermitidos: Perfil[]) {
  return (
    req: Request,
    res: Response,
    next: NextFunction
  ): void => {
    if (!req.userPerfil) {
      res.status(401).json({
        error: "Usuário não autenticado",
      });
      return;
    }

    if (!perfisPermitidos.includes(req.userPerfil)) {
      res.status(403).json({
        error: "Acesso negado. Permissão insuficiente.",
      });
      return;
    }

    next();
  };
}